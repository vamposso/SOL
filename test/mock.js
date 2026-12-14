// In-Memory-Ersatz für window.claude (nur für lokale Tests)
(()=>{const store=new Map(),subs=[];const ME=window.__ME||{id:'u_admin',name:'Admin',admin:true};
const snapDoc=p=>({id:p.split('/').pop(),exists:store.has(p),data:()=>store.has(p)?JSON.parse(JSON.stringify(store.get(p))):undefined,metadata:{fromCache:false,hasPendingWrites:false}});
const notify=()=>subs.forEach(s=>s());
const coll=path=>({path,doc:id=>docr(path+'/'+(id||Math.random().toString(36).slice(2,10))),
 onSnapshot(next){const f=()=>{const docs=[...store.keys()].filter(k=>k.startsWith(path+'/')&&k.split('/').length===path.split('/').length+1).sort().map(snapDoc);next({docs,size:docs.length,empty:!docs.length,metadata:{fromCache:false}})};subs.push(f);setTimeout(f,20);return()=>{}}});
const docr=path=>({id:path.split('/').pop(),path,get:async()=>snapDoc(path),set:async d=>{store.set(path,JSON.parse(JSON.stringify(d)));notify()},delete:async()=>{store.delete(path);notify()},
 onSnapshot(next){const f=()=>next(snapDoc(path));subs.push(f);setTimeout(f,20);return()=>{}}});
window.__store=store;
if(window.__SEED)for(const[k,v]of Object.entries(window.__SEED))store.set(k,v);
window.claude={use:async n=>n==='db'?{doc:docr,collection:coll}:n==='user'?{id:async()=>ME.id,canEdit:async()=>ME.admin,isOwner:async()=>ME.owner??ME.admin,can:async()=>true,me:async()=>({name:ME.name}),profiles:async ids=>Object.fromEntries(ids.map(i=>[i,{name:{u_ndr:'Nadja R.',u_mga:'Marina G.',u_admin:'Admin'}[i]||''}])),search:async q=>[{id:'u_ndr',name:'Nadja R.'}]}:n==='downloads'?{save:async x=>{window.__saved=x;return{status:'saved'}}}:null}})();
