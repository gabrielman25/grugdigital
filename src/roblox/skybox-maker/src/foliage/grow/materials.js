// Physically based materials with leaf translucency, crown shading and wind.
import * as THREE from 'three';
export const U = { uTime: { value: 0 }, uWind: { value: .35 }, uTall: { value: 5 }, uView: { value: 0 } };

export const WIND = /* glsl */`
uniform float uTime,uWind,uTall; 
vec3 sway(vec3 p){ float k=pow(clamp(p.y/uTall,0.,1.2),1.6)*uTall*uWind, s=1./(uTall*.3+.2); float t=uTime;
  vec3 a=vec3(1.,0.,.45)*(.018+.014*sin(t*.9+p.x*s*.6)+.007*sin(t*2.1+p.z*s*1.7));
  a+=.006*vec3(sin(t*2.6+p.y*s*4.+p.z*s*3.),.6*sin(t*3.1+p.x*s*4.),cos(t*2.3+p.x*s*3.)); return a*k; }
`;
const project = /* glsl */`
vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
  #ifdef LEAF
    mvPosition.xz+=uWind*position.y*position.y*vec2(.05*sin(uTime*5.3+aInfo.y*40.),.13*sin(uTime*4.1+aInfo.y*61.));
  #endif
  mvPosition=instanceMatrix*mvPosition;
#endif
mvPosition.xyz+=sway(mvPosition.xyz); vec3 gW=mvPosition.xyz; mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`;
const phys = THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );', `reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
  #ifdef LEAF
    float back=saturate(dot(-geometryNormal,directLight.direction)), fwd=pow(saturate(dot(-geometryViewDir,directLight.direction)),6.);
    reflectedLight.directDiffuse += gTrans*directLight.color*RECIPROCAL_PI*(back*(1.+1.4*fwd)+.12);
  #endif`);
const debug = /* glsl */`
if(uView>0.){ vec3 dv=diffuseColor.rgb; if(uView>1.5) dv=pow(normal*.5+.5,vec3(2.2)); if(uView>2.5) dv=pow(vec3(roughnessFactor),vec3(2.2)); if(uView>3.5) dv=vec3(gAO*gAO);
#ifdef LEAF
 if(uView>4.5) dv=gTrans*2.;
#else
 if(uView>4.5) dv=vec3(0.);
#endif
 gl_FragColor=linearToOutputTexel(vec4(dv,gl_FragColor.a)); }
#include <dithering_fragment>`;

function patch(m, leaf, under, thin) {
  const d = leaf ? '#define LEAF\n' : ''; m.customProgramCacheKey = () => 'fol' + (leaf ? 1 : 0) + (thin ? 't' : '') + m.type;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, { uUnder: { value: new THREE.Color(under ?? '#7d9166') } }); m.userData.shader = s;
    s.vertexShader = d + s.vertexShader.replace('#include <common>', `#include <common>\n${WIND}\n#ifdef USE_INSTANCING\nattribute vec4 aInfo;\n#endif\nvarying vec2 vInfo;`)
      .replace('#include <project_vertex>', project + '\n#ifdef USE_INSTANCING\nvInfo=aInfo.xy;\n#else\nvInfo=vec2(1.);\n#endif')
      .replace('#include <worldpos_vertex>', '#if defined(USE_ENVMAP)||defined(DISTANCE)||defined(USE_SHADOWMAP)||defined(USE_TRANSMISSION)||NUM_SPOT_LIGHT_COORDS>0\nvec4 worldPosition=modelMatrix*vec4(gW,1.);\n#endif');
    s.fragmentShader = d + s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vInfo; uniform float uView; uniform vec3 uUnder; vec3 gTrans=vec3(0.); float gAO=1.;')
      .replace('#include <lights_physical_pars_fragment>', phys)
      .replace('#include <map_fragment>', `#include <map_fragment>
        #ifdef LEAF
          { vec2 tx=vMapUv*vec2(textureSize(map,0)); vec2 a=dFdx(tx),b=dFdy(tx); float lod=max(0.,.5*log2(max(dot(a,a),dot(b,b)))); diffuseColor.a*=1.+lod*${thin ? '.07' : '.2'}; }
          vec3 topCol=diffuseColor.rgb; if(!gl_FrontFacing) diffuseColor.rgb=mix(diffuseColor.rgb,uUnder*(.35+.65*dot(topCol,vec3(.3,.6,.1))/.12),.42);
        #endif`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        #ifdef LEAF
          if(!gl_FrontFacing) roughnessFactor=min(1.,roughnessFactor+.22);
          gTrans=pow(max(topCol,vec3(0.)),vec3(.82))*vec3(1.05,1.12,.42)*texelRoughness.b*1.15;
        #endif`)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
        gAO=vInfo.x;
        #ifdef USE_AOMAP
          gAO*=ambientOcclusion;
        #endif
        reflectedLight.indirectDiffuse*=vInfo.x; reflectedLight.indirectSpecular*=vInfo.x*vInfo.x; reflectedLight.directSpecular*=mix(.35,1.,vInfo.x);
        #ifdef LEAF
          reflectedLight.indirectDiffuse+=gTrans*.16*vInfo.x*ambientLightColor;
        #endif`)
      .replace('#include <dithering_fragment>', debug);
  };
  return m;
}
function depth(map, leaf) { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: leaf ? map : null, alphaTest: leaf ? .45 : 0, side: THREE.DoubleSide }); m.customProgramCacheKey = () => 'dep' + leaf; m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = (leaf ? '#define LEAF\n' : '') + s.vertexShader.replace('#include <common>', `#include <common>\n${WIND}\n#ifdef USE_INSTANCING\nattribute vec4 aInfo;\n#endif`).replace('#include <project_vertex>', project); }; return m; }

export function leafMaterial(t, o = {}) {
  const m = new THREE.MeshPhysicalMaterial({ map: t.map, normalMap: t.normal, roughnessMap: t.orm, aoMap: t.orm, roughness: 1, metalness: 0, side: THREE.DoubleSide, alphaTest: .45, alphaToCoverage: true, specularIntensity: o.spec ?? .75 }); m.normalScale.setScalar(o.normalScale ?? 1);
  if (o.sheen) { m.sheen = o.sheen; m.sheenRoughness = .6; m.sheenColor = new THREE.Color('#dfe6d0'); } m.userData.depth = depth(t.map, true); return patch(m, true, o.under, o.thin);
}
export function solidMaterial(t, o = {}) {
  const m = new THREE.MeshPhysicalMaterial({ map: t.map, normalMap: t.normal, roughnessMap: t.orm, aoMap: t.orm, roughness: 1, metalness: 0, vertexColors: !!o.vertexColors, clearcoat: o.coat ?? 0, clearcoatRoughness: .24 }); m.normalScale.setScalar(o.normalScale ?? 1); if (o.double) m.side = THREE.DoubleSide;
  if (o.fuzz) { m.sheen = o.fuzz; m.sheenRoughness = .5; m.sheenColor = new THREE.Color('#ffd9b8'); } m.userData.depth = depth(t.map, false); return patch(m, false);
}
