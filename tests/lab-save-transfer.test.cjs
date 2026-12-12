const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const html=fs.readFileSync(require('node:path').join(__dirname,'../kop-dev-002-test.html'),'utf8');
const code=html.match(/<script>\s*'use strict';([\s\S]*?)<\/script>/)[1];
const prefix=code.split('let state=load();')[0],save=code.match(/function save\(\)\{const status=.*?\n/)[0];
const key='kop-aetheria-v02';
function env(fail){const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>{if(fail?.(k,v))throw Error('quota');map.set(k,v)},removeItem:k=>map.delete(k)};
const ctx=vm.createContext({kopTestStorage:storage,location:{reload(){}},document:{getElementById:()=>({})},console:{info(){}}});
vm.runInContext(prefix+'let state=load();'+save+';globalThis.api={fresh,transferSave,save,get state(){return state},get locked(){return transferLocked}}',ctx);
return {api:ctx.api,map,storage}}
test('import blocks autosave before delayed reload',()=>{const {api,map,storage}=env();const b=api.fresh();b.levels.wood=17;storage.setItem(key,JSON.stringify(b));const a=api.fresh();a.levels.wood=16;api.transferSave(a);assert.equal(api.save(),false);assert.equal(JSON.parse(map.get(key)).levels.wood,16);assert.equal(api.state.levels.wood,16);assert.equal(JSON.parse(map.get(key+'-avant-import')).levels.wood,17)});
test('restore blocks autosave before delayed reload',()=>{const {api,map,storage}=env();const b=api.fresh();b.levels.wood=17;storage.setItem(key+'-avant-import',JSON.stringify(b));api.transferSave(b,true);assert.equal(api.save(),false);assert.equal(JSON.parse(map.get(key)).levels.wood,17)});
test('failed write rolls back previous backup',()=>{const {api,map,storage}=env((k,v)=>k===key&&JSON.parse(v).levels.wood===16);const b=api.fresh();b.levels.wood=17;storage.setItem(key,JSON.stringify(b));storage.setItem(key+'-avant-import','prior');const a=api.fresh();a.levels.wood=16;assert.throws(()=>api.transferSave(a));assert.equal(api.locked,false);assert.equal(map.get(key+'-avant-import'),'prior');assert.equal(JSON.parse(map.get(key)).levels.wood,17)});
