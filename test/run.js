const {chromium}=require('playwright');const path=require('path');
const url='file://'+path.resolve(__dirname,'../index.html');const out=process.argv[2];
const seed={'config/team':{members:{NDR:{name:'Nadja',target:200000,uid:'u_ndr',order:1},MGA:{name:'Marina',target:200000,uid:'u_mga',order:2},CFA:{name:'Christian',target:200000,uid:'',order:3}}},
 'entries/u_ndr/items/a':{cat:'abo',datum:'2027-01-15',projekt:'Müller GmbH',vk:500,art:'basic'},
 'entries/u_ndr/items/b':{cat:'dl',datum:'2027-02-03',projekt:'Projekt X',wert:40000},
 'entries/u_mga/items/c':{cat:'tipp',datum:'2027-03-10',projekt:'Saneware',wert:12000},
 'requests/u_cfa':{kuerzel:'CFA'}};
(async()=>{const b=await chromium.launch();const errs=[];
 async function page(me,w=1280){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.addInitScript(([me,seed])=>{window.__ME=me;window.__SEED=seed},[me,seed]);await p.addInitScript({path:path.resolve(__dirname,'mock.js')});await p.goto(url);await p.waitForTimeout(400);return p}
 // Admin
 let p=await page({id:'u_admin',name:'Chefin',admin:true});
 await p.screenshot({path:out+'/1_gesamt.png',fullPage:true});
 console.log('H1 total:',await p.textContent('h1'));
 await p.click('nav button[data-v=list]');await p.click('[data-who=NDR]');
 await p.click('[data-add=liz]');await p.fill('#f_projekt','Kunde Lizenz');await p.fill('#f_datum','2027-04-02');await p.fill('#f_liste','1000');await p.fill('#f_vk','900');await p.fill('#f_lz','3');
 console.log('calc:',await p.textContent('#calc'));
 await p.screenshot({path:out+'/2_dialog.png'});
 await p.click('#save');await p.waitForTimeout(200);
 console.log('stored:',JSON.stringify([...await p.evaluate(()=>[...window.__store.entries()].filter(([k])=>k.includes('items')).map(([k,v])=>[k,v.cat,v.ek]))]));
 await p.screenshot({path:out+'/3_liste.png',fullPage:true});
 await p.click('nav button[data-v=dash]');await p.waitForTimeout(100);console.log('H1 dash:',await p.textContent('h1'));
 await p.screenshot({path:out+'/4_dash.png',fullPage:true});
 await p.click('nav button[data-v=team]');await p.waitForTimeout(100);await p.screenshot({path:out+'/5_team.png',fullPage:true});
 await p.click('[data-ok=u_cfa]');await p.waitForTimeout(200);console.log('CFA uid:',await p.evaluate(()=>window.__store.get('config/team').members.CFA.uid));
 await p.fill('#r_aboBasic','50 %');await p.click('#saver');await p.waitForTimeout(100);console.log('rules:',JSON.stringify(await p.evaluate(()=>window.__store.get('config/rules'))));
 await p.click('nav button[data-v=total]');await p.click('#xls');await p.waitForTimeout(1500);console.log('xlsx saved:',await p.evaluate(()=>window.__saved?.filename));
 // Mitarbeiterin
 let q=await page({id:'u_ndr',name:'Nadja R.',admin:false},390);
 console.log('tabs NDR:',await q.$$eval('nav button',bs=>bs.map(b=>b.textContent)));
 await q.screenshot({path:out+'/6_nadja_mobile.png',fullPage:true});
 let r=await page({id:'u_new',name:'Neu',admin:false},390);await r.screenshot({path:out+'/7_join.png',fullPage:true});
 console.log('errors:',errs);await b.close()})();
