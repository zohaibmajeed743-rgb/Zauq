if('CSSViewTransitionRule' in window)document.documentElement.classList.add('vt');
(function(){const h=document.head,l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300..800&display=swap';h.appendChild(l)})();
/* Zauq core: config, data layer (demo localStorage <-> Supabase), cart, layout, effects */
(function(){
'use strict';
const CFG=window.ZAUQ_CONFIG||{};
if(CFG.SUPABASE_URL){const l=document.createElement('link');l.rel='preconnect';l.href=CFG.SUPABASE_URL;l.crossOrigin='';document.head.appendChild(l)}
const LIVE=!!(CFG.SUPABASE_URL&&CFG.SUPABASE_ANON_KEY);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>'Rs. '+Math.round(Number(n)||0).toLocaleString('en-PK');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>(p||'id')+Math.random().toString(36).slice(2,8);
const MEMLS={};const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return k in MEMLS?JSON.parse(MEMLS[k]):d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){MEMLS[k]=JSON.stringify(v);return false}},del(k){try{localStorage.removeItem(k)}catch(e){delete MEMLS[k]}}};

/* ---------- generated placeholder art (demo products) ---------- */
const TONES=[['#E4DCC0','#1E4A34'],['#1E4A34','#EAE2C8'],['#CBD8C2','#12301F'],['#EFE7D2','#8A6A33'],['#2C6648','#F3EDDC']];
const mixc=(h,t,k)=>{const c=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=c(h),B=c(t);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const G=(id,c,a)=>`<linearGradient id="${id}" x1="${a?0:0}" y1="0" x2="${a?1:0}" y2="1"><stop offset="0" stop-color="${mixc(c,'#ffffff',.38)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${mixc(c,'#000000',.4)}"/></linearGradient>`;
const METAL=(id)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f1e0"/><stop offset=".35" stop-color="#b9b39c"/><stop offset=".55" stop-color="#efe9d4"/><stop offset="1" stop-color="#7e7a68"/></linearGradient>`;
const SH=(cx,cy,rx,ry)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity=".22" filter="url(#bl)"/>`;
const SHAPES={
watch:f=>`<defs>${G('a',f,1)}${METAL('m')}<radialGradient id="d" cx=".35" cy=".28" r=".9"><stop offset="0" stop-color="${mixc(f,'#ffffff',.3)}"/><stop offset="1" stop-color="${mixc(f,'#000000',.45)}"/></radialGradient></defs>${SH(300,566,150,16)}
<rect x="252" y="30" width="96" height="190" rx="26" fill="url(#a)"/><rect x="252" y="380" width="96" height="190" rx="26" fill="url(#a)"/><g fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2.5" stroke-dasharray="7 6"><rect x="260" y="38" width="80" height="174" rx="20"/><rect x="260" y="388" width="80" height="174" rx="20"/></g>
<rect x="446" y="278" width="26" height="44" rx="8" fill="url(#m)"/><circle cx="300" cy="300" r="158" fill="url(#m)"/><circle cx="300" cy="300" r="140" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="3"/><circle cx="300" cy="300" r="132" fill="url(#d)"/>
<g stroke="#fff" stroke-opacity=".85" stroke-linecap="round">${[...Array(12)].map((_,i)=>{const t=i*Math.PI/6,l=i%3?9:18,w=i%3?3:5;return`<line x1="${300+Math.sin(t)*118}" y1="${300-Math.cos(t)*118}" x2="${300+Math.sin(t)*(118-l)}" y2="${300-Math.cos(t)*(118-l)}" stroke-width="${w}"/>`}).join('')}</g>
<g filter="url(#sd)"><path d="M300 300L300 214" stroke="#f6f1e0" stroke-width="8" stroke-linecap="round" transform="rotate(-35 300 300)"/><path d="M300 300L300 186" stroke="#f6f1e0" stroke-width="5" stroke-linecap="round" transform="rotate(62 300 300)"/><circle cx="300" cy="300" r="9" fill="#f6f1e0"/></g>
<path d="M190 230a135 135 0 0 1 220-40" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="14" stroke-linecap="round"/>`,
earbuds:f=>`<defs>${G('a',f,1)}${G('b',mixc(f,'#ffffff',.55),1)}</defs>${SH(300,486,200,18)}
<rect x="120" y="260" width="360" height="220" rx="96" fill="url(#a)"/><path d="M120 340h360" stroke="#000" stroke-opacity=".3" stroke-width="3"/><path d="M130 336h340" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><circle cx="300" cy="404" r="9" fill="#fff" opacity=".8"/><path d="M150 288q150-26 300 0" stroke="#fff" stroke-opacity=".28" stroke-width="8" fill="none" stroke-linecap="round"/>
<g><ellipse cx="226" cy="190" rx="42" ry="58" fill="url(#b)" transform="rotate(-12 226 190)"/><rect x="236" y="215" width="22" height="64" rx="11" fill="url(#b)" transform="rotate(-12 247 247)"/><ellipse cx="374" cy="190" rx="42" ry="58" fill="url(#b)" transform="rotate(12 374 190)"/><rect x="342" y="215" width="22" height="64" rx="11" fill="url(#b)" transform="rotate(12 353 247)"/></g>`,
phone:f=>`<defs>${G('a',f,1)}<radialGradient id="l"><stop offset="0" stop-color="#555"/><stop offset=".45" stop-color="#111"/><stop offset="1" stop-color="#000"/></radialGradient></defs>${SH(300,566,150,14)}
<rect x="168" y="50" width="264" height="510" rx="58" fill="url(#a)"/><rect x="428" y="170" width="6" height="64" rx="3" fill="${mixc(f,'#000000',.4)}"/><rect x="166" y="150" width="6" height="40" rx="3" fill="${mixc(f,'#000000',.4)}"/>
<rect x="190" y="74" width="124" height="124" rx="34" fill="${mixc(f,'#000000',.25)}" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>${[[226,110],[278,110],[252,162]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="21" fill="#2a2a2a"/><circle cx="${c[0]}" cy="${c[1]}" r="15" fill="url(#l)"/><circle cx="${c[0]-5}" cy="${c[1]-5}" r="4" fill="#fff" opacity=".6"/>`).join('')}
<path d="M200 480q10-200 80-340" stroke="#fff" stroke-opacity=".18" stroke-width="22" fill="none" stroke-linecap="round"/><text x="300" y="500" text-anchor="middle" font-family="Georgia,serif" font-size="30" fill="#fff" fill-opacity=".6">Zauq</text>`,
wallet:f=>`<defs>${G('a',f,1)}</defs>${SH(300,470,210,16)}
<rect x="150" y="196" width="300" height="46" rx="8" fill="#f4efe0"/><rect x="160" y="176" width="280" height="46" rx="8" fill="#d9d2bb"/><rect x="170" y="158" width="260" height="46" rx="8" fill="#b9b296"/>
<rect x="100" y="210" width="400" height="260" rx="38" fill="url(#a)"/><path d="M100 300h400" stroke="#000" stroke-opacity=".28" stroke-width="3"/><path d="M104 304h392" stroke="#fff" stroke-opacity=".18" stroke-width="2"/>
<rect x="122" y="232" width="356" height="216" rx="24" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="3" stroke-dasharray="10 8"/><rect x="266" y="370" width="68" height="40" rx="8" fill="#000" fill-opacity=".18" stroke="#fff" stroke-opacity=".5"/><text x="300" y="398" text-anchor="middle" font-family="Georgia,serif" font-size="22" fill="#fff" fill-opacity=".85">Z</text>
<path d="M110 232q190-30 380 0" stroke="#fff" stroke-opacity=".22" stroke-width="8" fill="none" stroke-linecap="round"/>`,
bottle:f=>`<defs>${G('c',mixc(f,'#ffffff',.2),1)}<linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".25" stop-color="#fff" stop-opacity=".1"/><stop offset=".75" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>${METAL('m')}</defs>${SH(300,556,150,14)}
<rect x="256" y="52" width="88" height="76" rx="12" fill="url(#m)"/><rect x="278" y="126" width="44" height="40" fill="#cfd6d2" opacity=".8"/><rect x="170" y="160" width="260" height="392" rx="44" fill="#e8efe9" fill-opacity=".55" stroke="#fff" stroke-opacity=".8" stroke-width="3"/>
<rect x="184" y="250" width="232" height="288" rx="34" fill="url(#c)" opacity=".95"/><rect x="170" y="160" width="260" height="392" rx="44" fill="url(#gl)"/><rect x="214" y="320" width="172" height="130" rx="10" fill="#f6f1e0" fill-opacity=".92"/><text x="300" y="372" text-anchor="middle" font-family="Georgia,serif" font-size="38" fill="#1b2a22">ZAUQ</text><path d="M240 398h120M256 418h88" stroke="#1b2a22" stroke-opacity=".6" stroke-width="3"/>
<path d="M200 190v330" stroke="#fff" stroke-opacity=".7" stroke-width="9" stroke-linecap="round"/>`,
shades:f=>`<defs><linearGradient id="n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b3f3d"/><stop offset=".55" stop-color="#0c0f0e"/><stop offset="1" stop-color="#000"/></linearGradient>${METAL('m')}</defs>${SH(300,420,230,14)}
<path d="M80 236L52 200M520 236l28-36" stroke="url(#m)" stroke-width="12" stroke-linecap="round"/><path d="M276 262q24-30 48 0" stroke="url(#m)" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M80 232h212q6 50-16 92-30 40-80 36-64-4-102-50-20-34-14-78z" fill="url(#n)" stroke="url(#m)" stroke-width="9"/><path d="M308 232h212q6 44-14 78-38 46-102 50-50 4-80-36-22-42-16-92z" fill="url(#n)" stroke="url(#m)" stroke-width="9"/>
<path d="M112 262q40-20 90-12M340 262q40-20 90-12" stroke="#fff" stroke-opacity=".45" stroke-width="7" fill="none" stroke-linecap="round"/>`,
belt:f=>`<defs>${G('a',f,0)}${METAL('m')}</defs>${SH(300,350,270,16)}
<rect x="30" y="250" width="540" height="96" rx="16" fill="url(#a)"/><rect x="30" y="256" width="540" height="6" fill="#fff" opacity=".2"/><path d="M40 270h520M40 326h520" stroke="#fff" stroke-opacity=".4" stroke-width="2.5" stroke-dasharray="9 7"/>
${[360,400,440,480,520].map(x=>`<circle cx="${x}" cy="298" r="9" fill="#000" fill-opacity=".45"/>`).join('')}
<rect x="170" y="216" width="150" height="164" rx="26" fill="none" stroke="url(#m)" stroke-width="20"/><rect x="262" y="276" width="86" height="44" rx="10" fill="url(#m)"/>`};
function art(kind,tone){
  const t=TONES[(tone||0)%TONES.length],f=t[1],bg=t[0],dark=mixc(bg,'#000000',.18);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><filter id="bl"><feGaussianBlur stdDeviation="9"/></filter><filter id="sd"><feDropShadow dx="2" dy="4" stdDeviation="3" flood-opacity=".4"/></filter><radialGradient id="bg" cx=".5" cy=".36" r=".85"><stop offset="0" stop-color="${mixc(bg,'#ffffff',.45)}"/><stop offset=".6" stop-color="${bg}"/><stop offset="1" stop-color="${dark}"/></radialGradient></defs><rect width="600" height="600" fill="url(#bg)"/>${(SHAPES[kind]||SHAPES.watch)(f)}</svg>`;
  return 'data:image/svg+xml;utf8,'+encodeURIComponent(svg);
}

/* ---------- defaults / seed ---------- */
const MAJOR=['Karachi','Lahore','Islamabad','Rawalpindi','Faisalabad','Multan','Peshawar','Quetta','Hyderabad','Sialkot','Gujranwala'];
const DEF_SETTINGS={storeName:'Zauq',tagline:'Taste, worn well.',
  announcement:'Delivery all over Pakistan via TCS  ·  Cash on Delivery available',
  whatsapp:'923719254430',email:'zohaibmajeed743@gmail.com',instagram:'',
  payment:{cod:true,online:true,accountTitle:'Zohaib Majeed',methods:[{name:'SadaPay',number:'03719254430'}]},
  shipping:{major:250,secondary:290,remote:340,extraMajor:50,extraSecondary:60,extraRemote:75,freeOver:0,codFee:0},
  majorCities:MAJOR,pixelId:'',coupons:[],sale:{text:'',endsAt:''},instagram:'',faq:'How long does delivery take? | We deliver through TCS. Most orders arrive in 2–5 working days depending on your city.\nCan I pay on delivery? | Yes. Cash on Delivery is available all over Pakistan, or you can pay online by transfer.\nHow do I pay online? | Choose Online transfer at checkout, send the amount to the account shown and enter your transaction ID. We confirm the payment before dispatch.\nWhat if my item arrives damaged? | Message us within 48 hours with photos and we will replace it or refund you.\nHow can I track my order? | Use the Track order page with your order ID and phone number, or watch for the TCS tracking number in your email.',policies:{delivery:'We deliver all over Pakistan through TCS. Orders are dispatched within 1–2 working days of confirmation, and delivery usually takes 2–5 working days depending on your city. You will receive your TCS tracking number by email. Delivery charges are shown at checkout before you pay.',returns:'If your item arrives damaged or is not what you ordered, message us within 48 hours of delivery with photos and we will replace it or refund you. Items must be unused and in their original packaging. For hygiene reasons, opened fragrances cannot be returned.',about:'Zauq is a small Pakistani store for watches, mobile accessories, men’s essentials and fragrances. Every piece is picked by hand. Message us any time — we reply fast.'}};
function seed(){
  const cats=[
   {id:'watches',name:'Watches',tagline:'Time, worn with intent.',kind:'watch',tone:1},
   {id:'mobile',name:'Mobile Accessories',tagline:'Everyday carry for your phone.',kind:'earbuds',tone:0},
   {id:'mens',name:"Men's Essentials",tagline:'Wallets, shades and finishing touches.',kind:'wallet',tone:3},
   {id:'fragrance',name:'Fragrances',tagline:'Leave a lasting impression.',kind:'bottle',tone:2}].map(c=>({id:c.id,name:c.name,tagline:c.tagline,image:art(c.kind,c.tone)}));
  const P=(id,cat,name,price,old,kind,tone,desc,opts,feat,w)=>({id,category:cat,name,price,oldPrice:old||0,desc,images:[art(kind,tone),art(kind,tone+1)],stock:20,featured:!!feat,hidden:false,weight:w||.5,options:opts||[],createdAt:Date.now()-(20+Math.random()*40)*864e5});
  const prods=[
   P('p-w1','watches','Meridian Classic',12500,15000,'watch',1,'Sample product. Brushed steel case, sapphire-style glass, leather strap.\nReplace this text from the admin panel.',[{name:'Strap',values:['Brown','Black','Green']}],1,.3),
   P('p-w2','watches','Noor Skeleton',18900,0,'watch',3,'Sample product. Open-heart dial with a gold-tone finish.',[{name:'Colour',values:['Gold','Silver']}],1,.3),
   P('p-w3','watches','Harbor Chrono',9800,11500,'watch',0,'Sample product. Everyday chronograph with a calm green dial.',[],0,.3),
   P('p-w4','watches','Azaan Slim',7400,0,'watch',2,'Sample product. Ultra-slim dress watch.',[{name:'Strap',values:['Tan','Black']}],0,.3),
   P('p-m1','mobile','Air Pods Pro Case',2200,2800,'earbuds',0,'Sample product. Wireless earbuds with a charging case.',[],1,.2),
   P('p-m2','mobile','Matte Phone Case',1200,0,'phone',1,'Sample product. Soft-touch matte case with camera protection.',[{name:'Model',values:['iPhone 13','iPhone 14','Galaxy S23']}],1,.2),
   P('p-m3','mobile','Fast Charger 33W',1800,0,'phone',4,'Sample product. Compact fast charger with braided cable.',[],0,.3),
   P('p-e1','mens','Leather Bifold Wallet',3200,3900,'wallet',3,'Sample product. Full-grain leather, six card slots.',[{name:'Colour',values:['Tan','Black']}],1,.2),
   P('p-e2','mens','Aviator Shades',2600,0,'shades',2,'Sample product. UV400 lenses, lightweight metal frame.',[],0,.2),
   P('p-e3','mens','Classic Leather Belt',2400,0,'belt',1,'Sample product. Reversible leather belt.',[{name:'Size',values:['32','34','36','38']}],0,.4),
   P('p-f1','fragrance','Oud Noir 50ml',4800,5500,'bottle',2,'Sample product. Warm oud with amber and a soft musk base.',[],1,.4),
   P('p-f2','fragrance','Azure Fresh 100ml',3900,0,'bottle',4,'Sample product. Clean citrus and marine notes for daily wear.',[],0,.5)];
  return{cats,prods};
}
function ensureDemo(){
  if(LIVE||ls.get('zq_seeded')===3)return;
  const s=seed();ls.set('zq_categories',s.cats);ls.set('zq_products',s.prods);ls.set('zq_settings',DEF_SETTINGS);if(!ls.get('zq_orders'))ls.set('zq_orders',[]);ls.set('zq_seeded',3);
}
ensureDemo();

/* ---------- Supabase REST ---------- */
async function sb(path,o){o=o||{};
  const tok=o.auth?await token():null;
  const r=await fetch(CFG.SUPABASE_URL+'/rest/v1/'+path,{method:o.method||'GET',headers:Object.assign({apikey:CFG.SUPABASE_ANON_KEY,Authorization:'Bearer '+(tok||CFG.SUPABASE_ANON_KEY),'Content-Type':'application/json',Prefer:'return=minimal,resolution=merge-duplicates'},o.headers||{}),body:o.body?JSON.stringify(o.body):undefined});
  if(!r.ok)throw new Error((await r.text())||r.statusText);
  const t=await r.text();return t?JSON.parse(t):null;
}
async function token(){
  const a=ls.get('zq_auth');if(!a)return null;
  if(Date.now()<a.exp-60000)return a.access;
  try{const r=await fetch(CFG.SUPABASE_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{apikey:CFG.SUPABASE_ANON_KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:a.refresh})});
    if(!r.ok)throw 0;const j=await r.json();ls.set('zq_auth',{access:j.access_token,refresh:j.refresh_token,exp:Date.now()+j.expires_in*1000,email:a.email});return j.access_token}catch(e){ls.del('zq_auth');return null}
}

/* ---------- Store ---------- */
const mem={};
const cacheOK=name=>LIVE&&name!=='orders'&&!ls.get('zq_auth');
async function pull(name){const r=await sb(name+'?select=id,data,created_at&order=created_at.asc',{auth:name==='orders'});return(r||[]).map(x=>Object.assign({id:x.id},x.data,{_created:x.created_at}))}
async function tableRaw(name){
  if(mem[name])return mem[name];
  let rows;
  if(cacheOK(name)){const c=ls.get('zq_c_'+name),age=c?Date.now()-c.t:1e12;
    if(c&&age<9e4)return(mem[name]=c.rows);
    if(c&&age<36e5){pull(name).then(r=>ls.set('zq_c_'+name,{t:Date.now(),rows:r})).catch(()=>{});return(mem[name]=c.rows)}
    rows=await pull(name);ls.set('zq_c_'+name,{t:Date.now(),rows});return(mem[name]=rows)}
  if(LIVE){rows=await pull(name)}
  else rows=ls.get('zq_'+name,[]);
  return(mem[name]=rows);
}
const pend={};
function table(name){if(mem[name])return Promise.resolve(mem[name]);return pend[name]||(pend[name]=tableRaw(name).finally(()=>{delete pend[name]}))}
async function put(name,obj){
  const{_created,...rest}=obj;delete mem[name];ls.del('zq_c_'+name);
  if(LIVE){await sb(name+'?on_conflict=id',{method:'POST',auth:true,body:{id:rest.id,data:Object.fromEntries(Object.entries(rest).filter(e=>e[0]!=='id'))}});return}
  const all=ls.get('zq_'+name,[]);const i=all.findIndex(x=>x.id===rest.id);i<0?all.push(rest):all[i]=rest;
  if(!ls.set('zq_'+name,all))throw new Error('Browser storage is full. Use fewer or smaller images (demo mode only).');
}
async function del(name,id){delete mem[name];ls.del('zq_c_'+name);
  if(LIVE){await sb(name+'?id=eq.'+encodeURIComponent(id),{method:'DELETE',auth:true});return}
  ls.set('zq_'+name,ls.get('zq_'+name,[]).filter(x=>x.id!==id));
}
function calcShipping(weight,zone,subtotal,S,method){
  const sh=S.shipping;if(sh.freeOver>0&&subtotal>=sh.freeOver)return 0;
  const base={major:sh.major,secondary:sh.secondary,remote:sh.remote}[zone]??sh.secondary;
  const ex={major:sh.extraMajor,secondary:sh.extraSecondary,remote:sh.extraRemote}[zone]??sh.extraSecondary;
  return base+Math.max(0,Math.ceil(weight)-1)*ex+(method==='cod'?(sh.codFee||0):0);
}
function couponCalc(code,sub,S){code=String(code||'').trim().toUpperCase();if(!code)return{discount:0};const c=(S.coupons||[]).find(x=>x.active!==false&&String(x.code).toUpperCase()===code);if(!c)return{error:'This code is not valid.'};if(c.min&&sub<c.min)return{error:'Add items worth '+money(c.min)+' or more to use this code.'};const d=c.type==='fixed'?Math.min(c.value,sub):Math.round(sub*Math.min(100,c.value)/100);return{discount:d,code:c.code}}
const Store={couponCalc,
  LIVE,
  async products(all){const p=await table('products');const r=all?p:p.filter(x=>!x.hidden);return r.slice().sort((a,b)=>(b.featured-a.featured)||((b.createdAt||0)-(a.createdAt||0)))},
  async product(id){return(await table('products')).find(x=>x.id===id)},
  async categories(){return table('categories')},
  async settings(){if(mem.settings)return mem.settings;return Store._sp||(Store._sp=Store._settings().finally(()=>{Store._sp=null}))},
  async _settings(){let s;
    if(LIVE){const c=cacheOK('settings')?ls.get('zq_c_settings'):null,age=c?Date.now()-c.t:1e12,get=async()=>{const r=await sb('settings?id=eq.main&select=data');const d=r&&r[0]&&r[0].data;if(d)ls.set('zq_c_settings',{t:Date.now(),d});return d};
      if(c&&age<9e4)s=c.d;else if(c&&age<36e5){s=c.d;get().catch(()=>{})}else{try{s=await get()}catch(e){}}}else s=ls.get('zq_settings');
    s=s||{};return(mem.settings=Object.assign({},DEF_SETTINGS,s,{payment:Object.assign({},DEF_SETTINGS.payment,s.payment),shipping:Object.assign({},DEF_SETTINGS.shipping,s.shipping),policies:Object.assign({},DEF_SETTINGS.policies,s.policies)}));
  },
  async saveSettings(s){delete mem.settings;ls.del('zq_c_settings');if(LIVE)await sb('settings?on_conflict=id',{method:'POST',auth:true,body:{id:'main',data:s}});else ls.set('zq_settings',s)},
  saveProduct:o=>put('products',o),deleteProduct:id=>del('products',id),
  saveCategory:o=>put('categories',o),deleteCategory:id=>del('categories',id),
  async orders(){delete mem.orders;const o=await table('orders');delete mem.orders;return o.slice().sort((a,b)=>(b.createdAt||0)-(a.createdAt||0))},
  saveOrder:o=>put('orders',o),
  async loadSample(){const s=seed();for(const c of s.cats)await put('categories',c);for(const p of s.prods)await put('products',p)},
  async resetDemo(){if(LIVE)return;['zq_seeded','zq_products','zq_categories','zq_settings','zq_orders'].forEach(ls.del);Object.keys(mem).forEach(k=>delete mem[k]);ensureDemo()},
  calcShipping,
  async placeOrder(order){
    if(LIVE){
      const r=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(order)});
      const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Order failed. Please try again or order on WhatsApp.');return j;
    }
    const S=await Store.settings(),lines=[];let sub=0,wt=0;
    for(const it of order.items){const p=await Store.product(it.id);if(!p)continue;const q=Math.max(1,it.qty|0);sub+=p.price*q;wt+=(p.weight||.5)*q;lines.push({id:p.id,name:p.name,price:p.price,qty:q,opt:it.opt||{},image:p.images&&p.images[0]});p.stock=Math.max(0,(p.stock||0)-q);await put('products',p)}
    const cp=couponCalc(order.coupon,sub,S),disc=cp.discount||0,ship=calcShipping(wt,order.customer.zone,sub,S,order.payment.method);
    const o={id:'ZQ-'+Math.random().toString(36).slice(2,8).toUpperCase(),createdAt:Date.now(),status:'pending',customer:order.customer,payment:order.payment,items:lines,subtotal:sub,discount:disc,coupon:cp.code||'',shipping:ship,total:sub-disc+ship,tracking:''};
    await put('orders',o);return{ok:true,id:o.id,order:o};
  },
  async track(id,phone){
    const digits=String(phone).replace(/\D/g,'').slice(-10);
    if(LIVE){const r=await fetch('/api/track',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,phone})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Order not found.');return j.order}
    const o=ls.get('zq_orders',[]).find(x=>x.id.toUpperCase()===String(id).trim().toUpperCase()&&x.customer.phone.replace(/\D/g,'').slice(-10)===digits);
    if(!o)throw new Error('No order found with that ID and phone number.');return o},
  /* admin auth */
  async login(email,pw){
    if(LIVE){const r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password:pw})});
      const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Login failed');ls.set('zq_auth',{access:j.access_token,refresh:j.refresh_token,exp:Date.now()+j.expires_in*1000,email});return true}
    if(pw==='zauq-admin'){sessionStorage.setItem('zq_demo_admin','1');return true}throw new Error('Wrong password');
  },
  logout(){ls.del('zq_auth');sessionStorage.removeItem('zq_demo_admin')},
  isAdmin(){return LIVE?!!ls.get('zq_auth'):sessionStorage.getItem('zq_demo_admin')==='1'},
  token,
  async upload(file){
    const blob=await resize(file,1100);
    if(!LIVE)return new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(blob)});
    const name=Date.now()+'-'+Math.random().toString(36).slice(2,7)+'.jpg',tok=await token();
    const r=await fetch(CFG.SUPABASE_URL+'/storage/v1/object/products/'+name,{method:'POST',headers:{apikey:CFG.SUPABASE_ANON_KEY,Authorization:'Bearer '+tok,'Content-Type':'image/jpeg'},body:blob});
    if(!r.ok)throw new Error('Image upload failed: '+await r.text());
    return CFG.SUPABASE_URL+'/storage/v1/object/public/products/'+name;
  }
};
function resize(file,max){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const k=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);c.toBlob(b=>{URL.revokeObjectURL(u);b?res(b):rej(new Error('Image error'))},'image/jpeg',.82)};img.onerror=()=>rej(new Error('Not a valid image'));img.src=u})}

/* ---------- Cart ---------- */
const Cart={
  items:ls.get('zq_cart',[]),
  save(){ls.set('zq_cart',this.items);document.dispatchEvent(new Event('cart'))},
  key:(id,opt)=>id+'|'+JSON.stringify(opt||{}),
  add(id,qty,opt){const k=this.key(id,opt),f=this.items.find(i=>i.key===k);f?f.qty+=qty:this.items.push({key:k,id,qty,opt:opt||{}});this.save();Z.track&&Z.track('AddToCart',{content_ids:[id],currency:'PKR'})},
  set(k,q){const f=this.items.find(i=>i.key===k);if(!f)return;f.qty=q;if(q<1)this.items=this.items.filter(i=>i.key!==k);this.save()},
  remove(k){this.items=this.items.filter(i=>i.key!==k);this.save()},
  clear(){this.items=[];this.save()},
  count(){return this.items.reduce((a,i)=>a+i.qty,0)},
  async lines(){const out=[];for(const i of this.items){const p=await Store.product(i.id);if(p&&!p.hidden)out.push(Object.assign({},i,{p}))}return out},
  async totals(zone,method,coupon){const S=await Store.settings(),L=await this.lines();let sub=0,wt=0;L.forEach(l=>{sub+=l.p.price*l.qty;wt+=(l.p.weight||.5)*l.qty});
    const cp=couponCalc(coupon,sub,S),disc=cp.discount||0,ship=L.length?(zone?calcShipping(wt,zone,sub,S,method):0):0;return{lines:L,subtotal:sub,discount:disc,couponErr:cp.error||'',shipping:ship,total:sub-disc+ship}}
};

const Wish={ids:ls.get('zq_wish',[]),has(id){return this.ids.includes(id)},toggle(id){this.ids=this.has(id)?this.ids.filter(x=>x!==id):this.ids.concat(id);ls.set('zq_wish',this.ids);document.dispatchEvent(new Event('wish'));return this.has(id)}};
const track=(e,d)=>{try{window.fbq&&window.fbq('track',e,d)}catch(x){}};
/* ---------- layout ---------- */
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)}
async function layout(){
  const S=await Store.settings(),cats=await Store.categories();
  if(S.pixelId&&/^\d{5,20}$/.test(S.pixelId)){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',S.pixelId);fbq('track','PageView')}
  const nav=cats.map(c=>`<a href="shop.html?cat=${esc(c.id)}" data-t="${esc(c.name)}">${esc(c.name)}</a>`).join('');
  const wa=S.whatsapp?`<a class="wa" aria-label="WhatsApp" target="_blank" rel="noopener" href="https://wa.me/${esc(S.whatsapp)}?text=${encodeURIComponent('Assalam o Alaikum, I have a question about '+S.storeName)}"><svg viewBox="0 0 32 32"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.4.7 4.6 1.8 6.5L3 29l6.9-1.8c1.8 1 3.9 1.5 6.1 1.5 7.2 0 13-5.7 13-12.9S23.200 3 16 3zm0 23.500c-2 0-3.900-.5-5.500-1.500l-.4-.2-4 1 1.100-3.900-.3-.4a10.500 10.500 0 0 1-1.600-5.600C5.300 9.900 10.100 5.300 16 5.300s10.700 4.700 10.700 10.500S21.900 26.500 16 26.500zm5.900-7.800c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.200-.2.300-.8 1-1 1.200-.2.200-.4.200-.7.100-1.900-.9-3.100-1.700-4.300-3.800-.3-.6.300-.5.900-1.700.1-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.100-.9.400-.3.300-1.200 1.100-1.200 2.800s1.200 3.300 1.400 3.500c.2.200 2.400 3.700 5.900 5.200 2.200.9 3 1 4.100.8.700-.1 1.900-.8 2.200-1.600.3-.8.300-1.400.2-1.600-.1-.2-.3-.2-.6-.4z"/></svg></a>`:'';
  document.body.insertAdjacentHTML('afterbegin',`<div class="loader${(()=>{try{return sessionStorage.getItem('zq_cur')?' cur':sessionStorage.getItem('zq_seen')?' nt':''}catch(e){return''}})()}" id="loader"><span>Zauq</span></div>
  ${S.announcement?`<div class="announce">${esc(S.announcement)}</div>`:''}
  <header class="hdr" id="hdr"><div class="hdr-in"><a class="brand" href="index.html"><img src="img/logo.png" alt=""><span>${esc(S.storeName)}</span><small>ذوق</small></a>
  <nav class="nav">${nav}</nav><div style="display:flex;gap:10px;align-items:center"><a class="wl-btn" href="wishlist.html" aria-label="Saved items">♡<b id="wlN"></b></a><button class="cart-btn" id="cartBtn" aria-label="Cart">Cart <b id="cartN">0</b></button><button class="menu-btn" id="menuBtn" aria-label="Menu" style="font-size:26px">☰</button></div></div></header>
  <div class="mnav" id="mnav"><button class="x" id="mx">✕</button><a href="index.html">Home</a>${cats.map(c=>`<a href="shop.html?cat=${esc(c.id)}">${esc(c.name)}</a>`).join('')}</div>
  <div class="ov" id="ov"></div><aside class="drawer" id="drawer"><div class="dr-h"><h3>Your Cart</h3><button id="dx" style="font-size:24px">✕</button></div><div class="dr-b" id="drb"></div><div class="dr-f" id="drf"></div></aside>
  <div class="toast" id="toast"></div>${wa}`);
  if($('.announce'))$('#hdr').style.top=$('.announce').offsetHeight+'px';
  const foot=`<footer class="foot"><div class="foot-g"><div><div class="big">${esc(S.storeName)} <span style="font-family:'Aref Ruqaa';font-weight:400;font-size:38px;color:var(--green)">ذوق</span></div><p style="max-width:34ch;margin-top:10px;color:var(--muted)">${esc(S.tagline)} Considered pieces, delivered across Pakistan.</p></div>
  <div><h4>Shop</h4>${cats.map(c=>`<a href="shop.html?cat=${esc(c.id)}">${esc(c.name)}</a>`).join('')}</div>
  <div><h4>Help</h4><a href="track.html">Track your order</a><a href="policy.html?p=delivery">Delivery</a><a href="policy.html?p=returns">Returns &amp; exchange</a><a href="policy.html?p=about">About &amp; contact</a><a href="checkout.html">Checkout</a>${S.whatsapp?`<a target="_blank" rel="noopener" href="https://wa.me/${esc(S.whatsapp)}">WhatsApp us</a>`:''}${S.email?`<a href="mailto:${esc(S.email)}">${esc(S.email)}</a>`:''}</div>
  <div><h4>Delivery</h4><p>TCS nationwide</p><p>Cash on Delivery</p><p>Online transfer</p></div></div>
  <div class="foot-p"><span>We accept</span><b>Cash on Delivery</b><b>SadaPay</b><b>Bank transfer</b><b>Delivered by TCS</b></div>
  <div class="foot-b"><span>© ${new Date().getFullYear()} ${esc(S.storeName)}. All rights reserved.</span><span>Made with care in Pakistan</span></div></footer>`;
  const f=$('#footer');if(f)f.outerHTML=foot;
  const h=$('#hdr'),open=()=>{$('#drawer').classList.add('on');$('#ov').classList.add('on');drawer()},close=()=>{$('#drawer').classList.remove('on');$('#ov').classList.remove('on')};
  $('#cartBtn').onclick=open;$('#dx').onclick=close;$('#ov').onclick=close;
  $('#menuBtn').onclick=()=>$('#mnav').classList.add('on');$('#mx').onclick=()=>$('#mnav').classList.remove('on');
  Z.openCart=open;
  let ly=0;addEventListener('scroll',()=>{const y=scrollY;h.classList.toggle('scrolled',y>40);h.classList.toggle('hide',y>ly&&y>500&&!$('#drawer').classList.contains('on'));ly=y},{passive:true});
  document.addEventListener('cart',()=>{count();if($('#drawer').classList.contains('on'))drawer()});count();
  {const hide=()=>{const l=$('#loader');if(l&&l.classList.contains('off'))return;try{sessionStorage.setItem('zq_seen','1');sessionStorage.removeItem('zq_cur')}catch(e){}if(l)l.classList.add('off')};Z.hideLoader=()=>setTimeout(hide,120);setTimeout(()=>{hide();document.documentElement.classList.add('pg-ready')},3000);addEventListener('pageshow',e=>{if(e.persisted){document.body.classList.remove('leaving');hide()}})}
}
function count(){const n=$('#cartN');if(n)n.textContent=Cart.count();const w=$('#wlN');if(w)w.textContent=Wish.ids.length||''}
document.addEventListener('wish',()=>{count();$$('[data-wish]').forEach(b=>b.classList.toggle('on',Wish.has(b.dataset.wish)))});
async function drawer(){
  const t=await Cart.totals(null),b=$('#drb'),f=$('#drf');
  if(!t.lines.length){b.innerHTML='<div class="empty"><h3>Nothing here yet</h3><p>Pick something you love.</p></div>';f.innerHTML='';return}
  b.innerHTML=t.lines.map(l=>`<div class="line"><a href="product.html?id=${esc(l.p.id)}"><img src="${esc(l.p.images[0])}" alt=""></a><div><h4>${esc(l.p.name)}</h4><small>${Object.entries(l.opt).map(e=>esc(e[0])+': '+esc(e[1])).join(' · ')}</small><div class="qty"><button data-q="${esc(l.key)}" data-d="-1">−</button><span>${l.qty}</span><button data-q="${esc(l.key)}" data-d="1">+</button></div></div><div style="text-align:right;font-weight:600">${money(l.p.price*l.qty)}<br><button class="rm" data-rm="${esc(l.key)}">Remove</button></div></div>`).join('');
  f.innerHTML=`<div class="row"><span>Subtotal</span><b>${money(t.subtotal)}</b></div><p style="font-size:12.5px;color:var(--muted)">Delivery charges are calculated at checkout.</p><a class="btn block" style="margin-top:14px" href="checkout.html">Checkout</a><a class="btn ghost block" style="margin-top:10px" href="cart.html">View full cart</a>`;
  $$('[data-q]',b).forEach(x=>x.onclick=()=>{const it=Cart.items.find(i=>i.key===x.dataset.q);Cart.set(x.dataset.q,it.qty+Number(x.dataset.d))});
  $$('[data-rm]',b).forEach(x=>x.onclick=()=>Cart.remove(x.dataset.rm));
}

/* ---------- effects ---------- */
const FX={
  lenis:null,
  init(){
    const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
    if(window.Lenis&&!rm){this.lenis=new Lenis({duration:1.15,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:true});
      if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);this.lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>this.lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
      else{const f=t=>{this.lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}}
    this.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');this.io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    this.refresh();
  },
  refresh(){$$('[data-reveal]:not(.in)').forEach(el=>this.io.observe(el));if(window.ScrollTrigger)setTimeout(()=>ScrollTrigger.refresh(),150)}
};
const rate=p=>{const r=(p.reviews||[]).filter(x=>x.rating);if(!r.length)return'';const a=Math.round(r.reduce((t,x)=>t+x.rating,0)/r.length);return`<div class="rt"><span>${'★'.repeat(a)}${'☆'.repeat(5-a)}</span> <small>(${r.length})</small></div>`};
const card=p=>{const off=p.oldPrice>p.price?Math.round(100-p.price/p.oldPrice*100):0,out=(p.stock|0)<1,low=!out&&(p.stock|0)<=5,opts=p.options&&p.options.length;
  return`<a class="card" href="product.html?id=${esc(p.id)}" data-reveal><div class="im">${out?'<span class="tag">Sold out</span>':((Date.now()-(p.createdAt||0)<12096e5)?'<span class="tag">New</span>':'')}${!out&&off?`<span class="tag sale">−${off}%</span>`:''}${p.drop?`<span class="tag drop">${esc(p.drop)}</span>`:''}<img src="${esc(p.images[0])}" alt="${esc(p.name)}" loading="lazy">${p.images[1]?`<img src="${esc(p.images[1])}" alt="" loading="lazy">`:''}<button class="heart ${Wish.has(p.id)?'on':''}" data-wish="${esc(p.id)}" aria-label="Save">♥</button><span class="qv" data-qv="${esc(p.id)}">Quick view</span></div><div class="meta"><div><div class="c">${esc(p.catName||'')}</div><div class="t">${esc(p.name)}</div>${rate(p)}</div><div class="p">${money(p.price)}${off?`<s>${money(p.oldPrice)}</s>`:''}</div></div>${low?`<div class="low">Only ${p.stock|0} left</div>`:''}<button class="addb" ${out?'disabled':`data-add="${esc(p.id)}"`}>${out?'Sold out':(opts?'Select options':'Add to cart')}</button></a>`};

const Z=window.Z={rate,Wish,track,CFG,LIVE,$,$$,money,esc,uid,ls,art,Store,Cart,FX,toast,card,layout,MAJOR,DEF_SETTINGS,page:{}};
Z.seo=function(o){
  const h=document.head,set=(sel,attr,val,mk)=>{let e=h.querySelector(sel);if(!e){e=document.createElement(mk.t);Object.entries(mk.a).forEach(x=>e.setAttribute(x[0],x[1]));h.appendChild(e)}e.setAttribute(attr,val)};
  const url=location.origin+location.pathname+(o.query||'');
  set('link[rel=canonical]','href',url,{t:'link',a:{rel:'canonical'}});
  if(o.title){document.title=o.title;set('meta[property="og:title"]','content',o.title,{t:'meta',a:{property:'og:title'}})}
  if(o.desc){const d=String(o.desc).replace(/\s+/g,' ').trim().slice(0,160);set('meta[name=description]','content',d,{t:'meta',a:{name:'description'}});set('meta[property="og:description"]','content',d,{t:'meta',a:{property:'og:description'}})}
  if(o.image&&/^https?:/.test(o.image))set('meta[property="og:image"]','content',o.image,{t:'meta',a:{property:'og:image'}});
  set('meta[property="og:url"]','content',url,{t:'meta',a:{property:'og:url'}});
  if(o.type)set('meta[property="og:type"]','content',o.type,{t:'meta',a:{property:'og:type'}});
  if(o.ld){let e=h.querySelector('script[data-ld]');if(!e){e=document.createElement('script');e.type='application/ld+json';e.dataset.ld='1';h.appendChild(e)}e.textContent=JSON.stringify(o.ld)}
};
Z.soon=function(S){
  const ig=(S.instagram||'zauq_.official').replace('@',''),ch=S.channelUrl||(S.whatsapp?'https://wa.me/'+S.whatsapp:''),pct=S.channelPct||10,d=S.drop||{},end=d.endsAt?new Date(d.endsAt).getTime():0;
  document.body.classList.add('soon');
  const m=$('main');if(!m)return;
  m.innerHTML=`<section class="soon-sec"><div class="soon-in"><div class="eyebrow">${esc(d.name||'Drop 001')}</div><h1 class="serif">Coming <em>soon.</em></h1>
  <p class="soon-p">Early access for our community. Follow us on Instagram and join our WhatsApp channel to get <b>${pct}% off</b> your first order and to hear the launch date before anyone else.</p>
  ${end>Date.now()?'<div class="soon-cd" id="soonCd"></div>':'<div class="soon-note">Launch date announced soon</div>'}
  <div class="soon-b">${ch?`<a class="btn" target="_blank" rel="noopener" href="${esc(ch)}">Join WhatsApp channel</a>`:''}<a class="btn ghost" target="_blank" rel="noopener" href="https://instagram.com/${esc(ig)}">Follow @${esc(ig)}</a></div>
  <small class="soon-s">${pct}% member discount. The code is shared in the channel.</small></div></section>`;
  if(end>Date.now()){const el=$('#soonCd'),t=()=>{let x=Math.max(0,end-Date.now()),dd=Math.floor(x/864e5),h=Math.floor(x%864e5/36e5),mi=Math.floor(x%36e5/6e4),sc=Math.floor(x%6e4/1e3);el.innerHTML=[[dd,'Days'],[h,'Hours'],[mi,'Min'],[sc,'Sec']].map(a=>`<div><b>${String(a[0]).padStart(2,'0')}</b><span>${a[1]}</span></div>`).join('')};t();setInterval(t,1000)}
};
Z.boot=async function(){
  document.documentElement.classList.remove('no-js');
  Store.settings();Store.categories();Store.products();
  setTimeout(()=>document.documentElement.classList.add('pg-ready'),1800);
  try{await layout()}catch(e){console.error(e)}
  FX.init();
  try{const S=await Store.settings();if(S.comingSoon!==false&&!['policy'].includes(document.body.dataset.page)){Z.soon(S);FX.refresh();document.documentElement.classList.add('pg-ready');Z.hideLoader&&Z.hideLoader();return}}catch(e){}
  const fn=Z.page[document.body.dataset.page];if(fn)try{await fn()}catch(e){console.error(e);const m=$('main');if(m)m.insertAdjacentHTML('afterbegin','<div class="empty"><h3>Something went wrong</h3><p>'+esc(e.message)+'</p></div>')}
  FX.refresh();
  document.documentElement.classList.add('pg-ready');Z.hideLoader&&Z.hideLoader();
};
/* quick add (cards) */
document.addEventListener('click',async e=>{const w=e.target.closest('[data-wish]');if(w){e.preventDefault();e.stopPropagation();const on=Wish.toggle(w.dataset.wish);toast(on?'Saved to your wishlist':'Removed from wishlist');return}const q=e.target.closest('[data-add]');if(!q)return;e.preventDefault();e.stopPropagation();
  const p=await Store.product(q.dataset.add);if(!p)return;if(p.options&&p.options.length){Z.go?Z.go('product.html?id='+p.id):location.href='product.html?id='+p.id;return}
  Cart.add(p.id,1);Z.flyToCart&&Z.flyToCart(q);toast(p.name+' added to cart');setTimeout(()=>Z.openCart&&Z.openCart(),700)});
})();
