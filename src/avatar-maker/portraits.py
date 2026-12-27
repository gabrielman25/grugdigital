"""Expose only the existing free library's illustrated Face_open PNGs to the generator.
Every byte comes from a file the previous free Avatar Maker already serves and caches."""
import json,struct,pathlib
def bake(root):
    library=root/'packs/grug-characters-general-1/files'
    out=root/'avatar-maker/illustrated'
    out.mkdir(exist_ok=True)
    catalog=json.loads((library/'files.json').read_text(encoding='utf-8'))['characters']
    assert len(catalog)==47
    names={}
    for row in catalog:
        key=row['slug']
        f,=[library/row['group']/key/v['name'] for v in row['files'] if v['name'].lower().endswith('.glb')]
        data=f.read_bytes()
        assert data[:4]==b'glTF'
        n=struct.unpack_from('<I',data,12)[0]
        gltf=json.loads(data[20:n+20])
        head,=[i for i in gltf['images'] if i.get('name')=='Face_open']
        v=gltf['bufferViews'][head['bufferView']]
        start=28+n+v.get('byteOffset',0)
        raw=data[start:start+v['byteLength']]
        assert raw[:8]==b'\x89PNG\r\n\x1a\n' and struct.unpack_from('>II',raw,16) in [(512,396),(512,332)]
        (out/(key+'.png')).write_bytes(raw)
        names[f.stem]=key
    assert len(names)==47
    (out/'index.json').write_text(json.dumps(names,separators=(',',':'))+'\n',encoding='utf-8')
if __name__=='__main__':bake(pathlib.Path(__file__).resolve().parents[2])
