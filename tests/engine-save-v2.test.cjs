const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const prefix=html.slice(html.indexOf('const KEY='),html.indexOf('let state=load();')),save=html.match(/function save\(\)\{const status=.*?\n/)[0],key='kop-aetheria-v02';
function env(initial={},fail){const map=new Map(Object.entries(initial)),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>{if(fail?.(k,v))throw Error('quota');map.set(k,v)},removeItem:k=>map.delete(k)};
const ctx=vm.createContext({localStorage:storage,location:{reload(){}},document:{getElementById:()=>({})},console:{info(){}}});vm.runInContext(prefix+'let state=load();'+save+';globalThis.api={fresh,transferSave,save,get state(){return state},get locked(){return transferLocked},get blocked(){return saveBlocked}}',ctx);return {api:ctx.api,map}}
const seed=env().api.fresh(),A={...seed,levels:{...seed.levels,wood:16}},B={...seed,levels:{...seed.levels,wood:17}},raw=JSON.stringify;
test('new game',()=>assert.equal(env().api.state.levels.wood,0));
test('legacy load',()=>assert.equal(env({[key]:raw(B)}).api.state.levels.wood,17));
test('import blocks autosave',()=>{const {api,map}=env({[key]:raw(B)});api.transferSave(A);assert.equal(api.save(),false);assert.equal(api.state.levels.wood,16);assert.equal(JSON.parse(map.get(key)).levels.wood,16);assert.equal(JSON.parse(map.get(key+'-avant-import')).levels.wood,17)});
test('restore blocks autosave',()=>{const {api,map}=env({[key]:raw(A),[key+'-avant-import']:raw(B)});api.transferSave(B,true);assert.equal(api.save(),false);assert.equal(JSON.parse(map.get(key)).levels.wood,17)});
test('failed write',()=>{const {api,map}=env({[key]:raw(B),[key+'-avant-import']:'prior'},(k,v)=>k===key&&JSON.parse(v).levels.wood===16);assert.throws(()=>api.transferSave(A));assert.equal(api.locked,false);assert.equal(map.get(key+'-avant-import'),'prior');assert.equal(JSON.parse(map.get(key)).levels.wood,17)});
test('corrupt preservation',()=>{const {api,map}=env({[key]:'{bad'});assert.equal(api.blocked,true);assert.equal(api.save(),false);assert.equal(map.get(key),'{bad')});
test('invalid import',()=>{const {api,map}=env({[key]:raw(B)});assert.throws(()=>api.transferSave({}));assert.equal(JSON.parse(map.get(key)).levels.wood,17)});
