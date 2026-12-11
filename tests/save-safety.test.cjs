const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const code=html.match(/<script>\s*'use strict';([\s\S]*?)<\/script>/)[1];
const prefix=code.slice(0,code.indexOf('let state=load();'));
function env(initial={},failKey=null){const map=new Map(Object.entries(initial));const storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>{if(k===failKey)throw Error('quota');map.set(k,v)}};const ctx=vm.createContext({localStorage:storage,Date});vm.runInContext(prefix+';globalThis.api={fresh,validateSave,normalizeSave,load,replaceSave,get blocked(){return saveBlocked}}',ctx);return {api:ctx.api,storage,map}}
const key='kop-aetheria-v02';
test('fresh and round trip',()=>{const {api}=env();const s=api.fresh();s.levels.wood=16;assert.equal(api.normalizeSave(api.validateSave(JSON.parse(JSON.stringify(s)))).levels.wood,16)});
test('corrupt load preserves raw',()=>{const {api,map}=env({[key]:'{bad'});api.load();assert.equal(api.blocked,true);assert.equal(map.get(key),'{bad')});
test('reject invalid queues and resources',()=>{const {api}=env();for(const mutate of [s=>s.res.wood=-1,s=>s.levels.wood=101,s=>s.ships=[null],s=>s.buildingQueue=[{id:'wood',starts:20,ends:10}],s=>s.inventory=[{id:'x',name:'x',category:'misc',quantity:-1}]]){const s=api.fresh();mutate(s);assert.throws(()=>api.validateSave(s))}});
test('import then restore retains backup',()=>{const {api,storage,map}=env();const a=api.fresh(),b=api.fresh();a.levels.wood=16;b.levels.wood=2;storage.setItem(key,JSON.stringify(a));api.replaceSave(storage,key,b);assert.equal(JSON.parse(map.get(key)).levels.wood,2);api.replaceSave(storage,key,JSON.parse(map.get(key+'-avant-import')),true);assert.equal(JSON.parse(map.get(key)).levels.wood,16);assert.equal(JSON.parse(map.get(key+'-avant-import')).levels.wood,16)});
test('backup write failure preserves current',()=>{const {api,storage,map}=env({[key]:'original'},key+'-avant-import');assert.throws(()=>api.replaceSave(storage,key,api.fresh()));assert.equal(map.get(key),'original')});
test('invalid import preserves current',()=>{const {api,storage,map}=env({[key]:'original'});assert.throws(()=>api.replaceSave(storage,key,{}));assert.equal(map.get(key),'original');assert.equal(map.has(key+'-avant-import'),false)});
