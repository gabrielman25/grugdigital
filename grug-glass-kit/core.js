/* Grug Glass Kit · shared job arithmetic. Values used to charge are independent of display units. */
(function (global) {
  'use strict';
  const SIDES = { exterior: 'Exterior', interior: 'Interior', both: 'Both sides' };
  const MARK_OPTIONS = {...SIDES,excluded:'Excluded'};
  const SERVICES = { driveway: 'Driveway', patio: 'Patio', fence: 'Fence', gutter: 'Gutter', other: 'Other' };
  const SHAPES = { rect: 'Rectangle', triangle: 'Triangle', circle: 'Circle', length: 'Length' };
  const UNITS = { ft: 'Feet', m: 'Meters' };
  const CURRENCIES = ['USD', 'CAD', 'AUD', 'GBP', 'EUR', 'NZD'];
  const EACH = { each: 'each', job: 'job', hr: 'hr', ft: 'ft', 'ft²': 'ft²', m: 'm', 'm²': 'm²' };
  const id = () => global.crypto.randomUUID ? global.crypto.randomUUID() :
    Array.from(global.crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2,'0')).join('');
  const copy = value => JSON.parse(JSON.stringify(value));
  const today = () => {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  };
  const initial = () => ({
    currency: 'USD', business: '', contact: '', unit: 'ft', minimum: '',
    cats: [{id: 'standard', name: 'Standard'}, {id:'large', name:'Large'}, {id:'french', name:'French'}],
    rates: {}, templates: []
  });
  const blankPad = (unit, service = 'driveway', shape = 'rect') => ({
    service, shape, unit, label: '', a: '', b: '', repeat: '1', circle: 'diameter', editId: ''
  });
  const examplePhoto = () => ({id:'sample', name:'Example photo', notes:'', w:960, h:723, marks:[]});
  function newJob(prefs, name = '') {
    return {
      ...copy(prefs), id:id(), date:today(), name, customer:'', address:'', notes:'', reference:'',
      photos:[], example:examplePhoto(), current:'sample', selection:{
        cat:prefs.cats[0].id, side:'exterior', screen:false, track:false
      },
      measures:[], pad:blankPad(prefs.unit), manual:[], includePhotos:false
    };
  }
  function init(){
    const prefs=initial(), job=newJob(prefs);
    return {version:1, rev:0, active:job.id, prefs, jobs:[job]};
  }
  const photos = j => j.photos.length ? j.photos : [j.example];
  const counted = j => photos(j).filter(p => p.id !== 'sample' || p.marks.length);
  const current = j => photos(j).find(p=>p.id===j.current) || photos(j)[0];
  const name = j => j.name || j.customer || 'Untitled job';
  const offset=(job,p)=>{let n=0;for(const item of photos(job)){if(item===p)break;n+=item.marks.length;}return n;};
  const plural=(n,s)=>n+' '+s+(n===1?'':'s');
  const summary=t=>plural(t.total,'pane')+' marked · '+t.included+' to clean · '+t.excluded+' excluded';
  const work=t=>plural(t.faces,'side')+' · '+plural(t.screen,'screen')+' · '+plural(t.track,'track');
  function tally(list) {
    const t = {total:0, included:0, faces:0, excluded:0, exterior:0, interior:0, both:0, screen:0, track:0, panes:{}};
    for (const p of list) for(const m of p.marks) {
      t.total++;
      if(m.side==='excluded'){t.excluded++;continue;}
      const k = paneKey(m.cat,m.side);
      t.included++;t.faces+=m.side==='both'?2:1;t[m.side]++; t.panes[k]=(t.panes[k]||0)+1;
      if(m.screen)t.screen++;
      if(m.track)t.track++;
    }
    return t;
  }
  function number(raw, digits=2, max=9999999.99) {
    const s=String(raw).trim();
    if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(s) || (s.split('.')[1]||'').length>digits || +s>max) return null;
    return +s;
  }
  const round2 = n => Math.round((n + Math.abs(n)*Number.EPSILON)*100);
  const cents = s => { const v=number(s);return v===null ? null : round2(v); };
  const display = (n,d=2) => n.toLocaleString('en-US',{maximumFractionDigits:d});
  const money = (n, cur) => n===null ? '—' : new Intl.NumberFormat('en-US',{
    style:'currency', currency:cur, currencyDisplay:'narrowSymbol', maximumFractionDigits:2, minimumFractionDigits:2
  }).format(n/100);
  const dimension = s => s==='length' ? 1 : 2;
  const unitLabel = (unit,d) => unit+(d===2?'²':'');
  const convert = (val,from,to,d=1) => from===to?val:val*(from==='ft' ? .3048 : 1/.3048)**d;
  const measureTitle = s => s.service==='other' ? (s.label || 'Other') : SERVICES[s.service];
  function changeUnit(pad, unit) {
    if(unit===pad.unit) return;
    for(const key of ['a','b']){
      const raw=pad[key], v=number(raw,6,1000000);
      if(v===null&&!pad[key+'Original']) continue;
      const old=pad[key+'Original'] || {raw, unit:pad.unit};
      pad[key+'Original']=old;
      pad[key]=old.unit===unit ? old.raw : String(+convert(+old.raw,old.unit,unit).toFixed(6));
    }
    pad.unit=unit;
  }
  function measure(p) {
    const a=number(p.a,6,1000000), b=number(p.b,6,1000000), repeats=number(p.repeat,0,999);
    if(a===null || a<=0) return {error:'Enter a positive measurement up to 1,000,000.',field:'a'};
    if((p.shape==='triangle'||p.shape==='rect') && (b===null || b<=0))
      return {error:'Enter a positive measurement up to 1,000,000.',field:'b'};
    if(repeats===null || repeats<1) return {error:'Enter 1 to 999 whole sections.',field:'repeat'};
    const single=p.shape==='rect' ? a*b : p.shape==='triangle' ? a*b/2 :
      p.shape==='circle' ? Math.PI*(p.circle==='radius'?a:a/2)**2 : a;
    const value=single*repeats, d=dimension(p.shape);
    if(value<.01 || value>99999999.99)return {error:'Use a section total from 0.01 to 99,999,999.99.',field:'a'};
    return {value, d, unit:unitLabel(p.unit,d)};
  }
  function formula(p) {
    const a=display(+p.a,6), b=display(+p.b,6), u=' '+p.unit;
    const one=p.shape==='rect'?a+' × '+b+u : p.shape==='triangle'?a+' × '+b+u+' ÷ 2' :
      p.shape==='circle'?(p.circle==='radius'?'Radius ':'Diameter ')+a+u : a+u;
    return SHAPES[p.shape]+' · '+one+(+p.repeat>1?' · '+p.repeat+' sections':'');
  }
  function totals(j,unit=j.pad.unit) {
    const out={area:0,length:0};
    for(const p of j.measures) {
      const {value,d}=measure(p);
      out[d===1?'length':'area']+=convert(value,p.unit,unit,d);
    }
    return out;
  }
  const paneKey=(cat,side) => 'pane:'+cat+':'+side;
  const measureKey=(m) => 'measure:'+m.service+':'+unitLabel(m.unit,dimension(m.shape))+
    (m.service==='other'?':'+m.label.trim().toLowerCase():'');
  function rows(j){
    const t=tally(photos(j)), list=[];
    function add(key,label,qty,unit,extra={}){
      list.push({key,label,qty,unit,rate:j.rates[key]??'',...extra});
    }
    for(const c of j.cats)for(const side of Object.keys(SIDES)){
      const k=paneKey(c.id,side);
      if(t.panes[k])add(k,c.name+' · '+SIDES[side], t.panes[k],'pane',{type:'pane'});
    }
    if(t.screen)add('screen','Screens',t.screen,'each',{type:'extra'});
    if(t.track)add('track','Tracks',t.track,'each',{type:'extra'});
    const groups=new Map();
    for(const m of j.measures){
      const r=measure(m),k=measureKey(m);
      if(!groups.has(k))groups.set(k,{label:measureTitle(m),qty:0,unit:r.unit});
      groups.get(k).qty+=r.value;
    }
    for(const [key,g]of groups) add(key, g.label, round2(g.qty)/100, g.unit,{type:'measure'});
    for(const x of j.manual)add('manual:'+x.id, x.label, +x.qty, x.unit, {rate:x.rate,type:'manual',id:x.id});
    return list;
  }
  const quantity = l => display(l.qty)+' '+(l.type==='extra'?l.key+(l.qty===1?'':'s'):l.unit==='pane'&&l.qty!==1?'panes':l.unit);
  function quote(j){
    const lines=rows(j);
    const minimum=j.minimum.trim()===''?0:cents(j.minimum);
    let missing=0, subtotal=0, overflow=false;
    for(const l of lines){
      const rate=cents(l.rate), q=round2(l.qty);
      l.amount=null;
      if(rate===null){missing++;continue;}
      if(!Number.isSafeInteger(q)||q<=0){overflow=true;continue;}
      // Integer cents and hundredths of units. Round a half-cent up once, per line.
      const amount=(BigInt(rate)*BigInt(q)+50n)/100n;
      if(amount>99999999999999n){overflow=true;continue;}
      l.amount=Number(amount); subtotal+=l.amount;
      if(subtotal>99999999999999)overflow=true;
    }
    const ready=!!lines.length && !missing && !overflow && minimum!==null;
    return {lines,missing,overflow,minimum,ready,subtotal:ready?subtotal:null,
      adjustment:ready?Math.max(0,minimum-subtotal):null, total:ready?Math.max(subtotal,minimum):null};
  }
  global.GlassCore=Object.freeze({SIDES,MARK_OPTIONS,offset,summary,work,SERVICES,SHAPES,UNITS,CURRENCIES,EACH,id,copy,today,newJob,init,
    blankPad, examplePhoto, photos, counted, current, name, tally, number, round2, cents, display, money,
    dimension, unitLabel, convert, measureTitle, changeUnit, measure, formula, totals, paneKey, measureKey, rows, quantity, quote});
})(globalThis);
