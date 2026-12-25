(function(){
const{$,$$,money,esc,Store,uid,toast:_t,ls}=Z,app=$('#app');
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2800)};
const STAT=['pending','confirmed','shipped','delivered','cancelled'];
const STATL={pending:'Pending',confirmed:'Confirmed',shipped:'Shipped',delivered:'Delivered',cancelled:'Cancelled'};
let tab='dash',cats=[],prods=[],orders=[],S={};
const fmt=t=>new Date(t).toLocaleString('en-PK',{dateStyle:'medium',timeStyle:'short'});
const fail=e=>{console.error(e);toast('Error: '+(e.message||e).toString().slice(0,160))};

function login(){
  app.innerHTML=`<div class="login"><form id="lf"><h1>Zauq Admin</h1><p style="color:var(--muted);margin-bottom:18px">Sign in to manage your store.</p>
  ${Store.LIVE?`<div class="fld"><label>Email</label><input class="inp" id="em" type="email" autocomplete="username" required></div>`:`<div class="note">Demo mode. Password: <b>zauq-admin</b><br>Data is stored in this browser only until you connect Supabase.</div>`}
  <div class="fld" style="margin-top:12px"><label>Password</label><input class="inp" id="pw" type="password" autocomplete="current-password" required></div>
  <p id="le" style="color:var(--red);min-height:20px;margin:6px 0"></p><button class="btn" style="width:100%">Sign in</button></form></div>`;
  $('#lf').onsubmit=async e=>{e.preventDefault();try{await Store.login(Store.LIVE?$('#em').value.trim():'',$('#pw').value);start()}catch(x){$('#le').textContent=x.message}};
}
async function load(){[cats,prods,orders,S]=await Promise.all([Store.categories(),Store.products(true),Store.orders(),Store.settings()])}
async function start(){
  if(!Store.isAdmin())return login();
  try{await load()}catch(e){if(Store.LIVE&&/JWT|401|expired/i.test(e.message)){Store.logout();return login()}fail(e)}
  shell();
}
function shell(){
  const pend=orders.filter(o=>o.status==='pending').length;
  const items=[['dash','Dashboard'],['products','Products'],['cats','Categories'],['orders','Orders',pend],['settings','Settings']];
  app.innerHTML=`<button class="mbtn" id="mb">☰ Menu</button><div class="shell"><aside id="sb"><h2>Zauq</h2>${items.map(i=>`<button data-t="${i[0]}" class="${tab===i[0]?'on':''}">${i[1]}${i[2]?`<b>${i[2]}</b>`:''}</button>`).join('')}<div class="sp"></div><a href="../index.html" target="_blank" style="color:#cfd9cb;padding:10px 14px;text-decoration:none">View store ↗</a><button id="lo">Sign out</button></aside><main id="main"></main></div><div class="mod" id="mod"><div class="in" id="modin"></div></div>`;
  $$('aside [data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;$('#sb').classList.remove('on');shell()});
  $('#lo').onclick=()=>{Store.logout();login()};$('#mb').onclick=()=>$('#sb').classList.toggle('on');
  $('#mod').onclick=e=>{if(e.target.id==='mod')closeMod()};
  ({dash,products,cats:categories,orders:ordersView,settings})[tab]();
}
const modal=h=>{$('#modin').innerHTML=h;$('#mod').classList.add('on')},closeMod=()=>$('#mod').classList.remove('on');
const catName=id=>{const c=cats.find(x=>x.id===id);return c?(c.parent?catName(c.parent)+' › ':'')+c.name:'—'};
const idsOf=id=>[id].concat(cats.filter(c=>c.parent===id).map(c=>c.id));
const catOrder=()=>{const t=cats.filter(c=>!c.parent),o=[];t.forEach(c=>{o.push(c);cats.filter(k=>k.parent===c.id).forEach(k=>o.push(k))});cats.filter(c=>c.parent&&!t.some(x=>x.id===c.parent)).forEach(c=>o.push(c));return o};
const demoNote=()=>Store.LIVE?'':`<div class="note"><b>Demo mode:</b> changes are saved in this browser only. Connect Supabase (see README) to make them live for all customers.</div>`;

/* ---------- dashboard ---------- */
function dash(){
  const today=new Date().setHours(0,0,0,0),paid=orders.filter(o=>['confirmed','shipped','delivered'].includes(o.status));
  const low=prods.filter(p=>(p.stock|0)<=3);
  $('#main').innerHTML=`<h1>Dashboard</h1>${demoNote()}
  ${!cats.length?`<div class="note">Your store is empty. <button class="btn sm" id="samp">Load sample categories &amp; products</button></div>`:''}
  <div class="cards"><div class="kpi"><b>${orders.filter(o=>o.createdAt>=today).length}</b><span>Orders today</span></div><div class="kpi"><b>${orders.filter(o=>o.status==='pending').length}</b><span>Pending orders</span></div><div class="kpi"><b>${money(paid.reduce((a,o)=>a+o.total,0))}</b><span>Confirmed sales</span></div><div class="kpi"><b>${prods.length}</b><span>Products</span></div></div>
  <h3 style="font-size:28px;margin-bottom:10px">Latest orders</h3><div class="tw"><table><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr>${orders.slice(0,6).map(o=>`<tr><td><b>${esc(o.id)}</b></td><td>${esc(o.customer.name)}</td><td>${money(o.total)}</td><td><span class="pillx s-${o.status}">${STATL[o.status]}</span></td><td>${fmt(o.createdAt)}</td></tr>`).join('')||'<tr><td colspan=5 style="color:var(--muted)">No orders yet.</td></tr>'}</table></div>
  ${low.length?`<h3 style="font-size:28px;margin:26px 0 10px">Low stock</h3><div class="tw"><table>${low.map(p=>`<tr><td>${esc(p.name)}</td><td>${p.stock|0} left</td></tr>`).join('')}</table></div>`:''}`;
  const sm=$('#samp');if(sm)sm.onclick=async()=>{try{await Store.loadSample();await load();toast('Sample data loaded');shell()}catch(e){fail(e)}};
}

/* ---------- products ---------- */
function products(){
  let q='',cf='';
  const draw=()=>{const l=prods.filter(p=>(!cf||idsOf(cf).includes(p.category))&&(!q||p.name.toLowerCase().includes(q)));
    $('#ptb').innerHTML=l.map(p=>`<tr><td><img src="${esc(p.images[0]||'')}" alt=""></td><td><b>${esc(p.name)}</b><br><small style="color:var(--muted)">${esc(catName(p.category))}</small></td><td>${money(p.price)}${p.oldPrice>p.price?`<br><small style="color:var(--muted)"><s>${money(p.oldPrice)}</s></small>`:''}</td><td>${p.stock|0}</td><td>${p.hidden?'<span class="pillx">Hidden</span>':p.featured?'<span class="pillx s-confirmed">Featured</span>':'<span class="pillx s-delivered">Live</span>'}</td><td style="white-space:nowrap"><button class="btn ghost sm" data-e="${esc(p.id)}">Edit</button> <button class="btn red sm" data-d="${esc(p.id)}">Delete</button></td></tr>`).join('')||'<tr><td colspan=6 style="color:var(--muted)">No products.</td></tr>';
    $$('[data-e]').forEach(b=>b.onclick=()=>pform(b.dataset.e));
    $$('[data-d]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this product permanently?'))return;try{await Store.deleteProduct(b.dataset.d);await load();toast('Deleted');shell()}catch(e){fail(e)}});};
  $('#main').innerHTML=`<h1>Products</h1>${demoNote()}<div class="bar"><input class="inp" id="pq" placeholder="Search products…"><select class="sel" id="pc"><option value="">All categories</option>${catOrder().map(c=>`<option value="${esc(c.id)}">${esc(catName(c.id))}</option>`).join('')}</select><button class="btn ghost" id="imp" style="margin-left:auto">Import many</button><button class="btn" id="np">+ Add product</button></div><div class="tw"><table><tr><th></th><th>Product</th><th>Price</th><th>Stock</th><th>Status</th><th></th></tr><tbody id="ptb"></tbody></table></div>`;
  $('#pq').oninput=e=>{q=e.target.value.toLowerCase();draw()};$('#pc').onchange=e=>{cf=e.target.value;draw()};$('#np').onclick=()=>pform();$('#imp').onclick=importMany;draw();
}

function importMany(){
  modal(`<h2>Import many products</h2><div class="note">1) Choose the <b>products.json</b> file I gave you. 2) Choose all the photos together. Each photo is matched by its file name. Products are created one by one; you can leave this page open and watch the count.</div><div class="fld"><label>products.json</label><input type="file" id="ij" accept=".json,application/json"></div><div class="fld" style="margin-top:12px"><label>Photos (select all)</label><input type="file" id="ip" accept="image/*" multiple></div><div id="ist" style="margin:14px 0;color:var(--muted)"></div><div style="display:flex;gap:10px"><button class="btn" id="ig">Start import</button><button class="btn ghost" id="cx">Close</button></div>`);
  $('#cx').onclick=closeMod;
  $('#ig').onclick=async()=>{
    const jf=$('#ij').files[0],ph=[...$('#ip').files];if(!jf)return toast('Choose products.json');
    let list;try{list=JSON.parse(await jf.text())}catch(e){return toast('products.json is not valid')}
    const byName={};ph.forEach(f=>byName[f.name.toLowerCase()]=f);
    const cid=k=>{k=String(k||'').toLowerCase();const c=cats.find(c=>c.id===k)||cats.find(c=>catName(c.id).toLowerCase().includes(k));return c?c.id:(cats[0]&&cats[0].id)};
    const have=new Set(prods.map(p=>p.name.toLowerCase()));let ok=0,skip=0,bad=[];$('#ig').disabled=true;
    for(let i=0;i<list.length;i++){const it=list[i];$('#ist').textContent=`Working… ${i+1} of ${list.length} (done ${ok}, skipped ${skip})`;
      try{if(have.has(String(it.name).toLowerCase())){skip++;continue}
        const files=[it.file].concat(it.more||[]).filter(Boolean).map(n=>byName[String(n).toLowerCase()]);
        if(!files.length||files.some(f=>!f)){bad.push(it.name+' (photo missing)');continue}
        const images=[];for(const f of files)images.push(await Store.upload(f));
        const pr={id:uid('p-'),category:cid(it.category),name:it.name,price:+it.price||0,oldPrice:+it.oldPrice||0,desc:it.desc||'',images,stock:+it.stock||0,featured:!!it.featured,hidden:false,weight:.5,options:[],specs:it.specs||[],createdAt:Date.now()-i};
        await Store.saveProduct(pr);ok++}catch(e){bad.push(it.name+' ('+(e.message||e)+')')}}
    await load();$('#ist').innerHTML=`<b>Finished.</b> Added ${ok}, skipped ${skip} (already there).${bad.length?'<br>Problems:<br>'+bad.map(esc).join('<br>'):''}`;$('#ig').disabled=false;toast('Import finished');
  };
}

function pform(id){
  if(!cats.length)return toast('Create a category first.');
  const p=id?JSON.parse(JSON.stringify(prods.find(x=>x.id===id))):{id:uid('p-'),category:cats[0].id,name:'',price:0,oldPrice:0,desc:'',images:[],stock:10,featured:false,hidden:false,weight:.5,options:[],createdAt:Date.now()};
  const optTxt=(p.options||[]).map(o=>o.name+': '+o.values.join(', ')).join('\n'),revTxt=(p.reviews||[]).map(r=>r.name+' | '+r.rating+' | '+r.text).join('\n'),specTxt=(p.specs||[]).map(x=>x[0]+': '+x[1]).join('\n');
  modal(`<h2>${id?'Edit':'Add'} product</h2><form id="pf"><div class="fg">
  <div class="fld full"><label>Name *</label><input class="inp" id="f_n" value="${esc(p.name)}" required></div>
  <div class="fld"><label>Category *</label><select class="sel" id="f_c">${catOrder().map(c=>`<option value="${esc(c.id)}" ${c.id===p.category?'selected':''}>${esc(catName(c.id))}</option>`).join('')}</select></div>
  <div class="fld"><label>Stock quantity</label><input class="inp" id="f_s" type="number" min="0" value="${p.stock|0}"></div>
  <div class="fld"><label>Price (Rs.) *</label><input class="inp" id="f_p" type="number" min="0" value="${p.price}" required></div>
  <div class="fld"><label>Old price (optional, shows discount)</label><input class="inp" id="f_o" type="number" min="0" value="${p.oldPrice||''}"></div>
  <div class="fld"><label>Weight (kg) — for TCS shipping</label><input class="inp" id="f_w" type="number" step="0.1" min="0.1" value="${p.weight||.5}"></div>
  <div class="fld"><label>Visibility</label><select class="sel" id="f_h"><option value="0" ${p.hidden?'':'selected'}>Visible in store</option><option value="1" ${p.hidden?'selected':''}>Hidden</option></select></div>
  <div class="fld full"><label>Description</label><textarea id="f_d" rows="4">${esc(p.desc)}</textarea></div>
  <div class="fld full"><label>Options (one per line, e.g.  Colour: Black, Brown)</label><textarea id="f_op" rows="2" placeholder="Strap: Brown, Black">${esc(optTxt)}</textarea></div>
  <div class="fld"><label>SKU / product code</label><input class="inp" id="f_k" value="${esc(p.sku||'')}"></div>
  <div class="fld full"><label>Specifications (one per line:  Material: Steel)</label><textarea id="f_sp" rows="3" placeholder="Case size: 40 mm\nMovement: Quartz">${esc(specTxt)}</textarea></div>
  <div class="fld full"><label>Customer reviews (one per line:  Name | 5 | Review text)</label><textarea id="f_rv" rows="3" placeholder="Ali | 5 | Beautiful watch, fast delivery">${esc(revTxt)}</textarea></div>
  <div class="fld full"><label>Photos (first one is the main photo)</label><div class="imgs" id="im"></div><input type="file" id="fi" accept="image/*" multiple hidden></div>
  <div class="fld full"><label>Drop name (e.g. Drop 001 — shows a tag on the product)</label><input class="inp" id="f_dr" value="${esc(p.drop||'')}" placeholder="Drop 001"></div>
  <label class="full" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="f_f" ${p.featured?'checked':''}> Featured (shown on the home page first)</label></div>
  <div style="display:flex;gap:10px;margin-top:20px;justify-content:flex-end"><button type="button" class="btn ghost" id="cx">Cancel</button><button class="btn" id="sv">Save product</button></div></form>`);
  const imgs=()=>{$('#im').innerHTML=p.images.map((s,i)=>`<div class="it"><img src="${esc(s)}" alt="">${i?'':'<span>Main</span>'}<button type="button" data-x="${i}">×</button></div>`).join('')+'<div class="add" id="ad">+</div>';
    $$('[data-x]').forEach(b=>b.onclick=()=>{p.images.splice(+b.dataset.x,1);imgs()});$('#ad').onclick=()=>$('#fi').click()};imgs();
  $('#fi').onchange=async e=>{toast('Uploading…');try{for(const f of e.target.files)p.images.push(await Store.upload(f));imgs();toast('Photos added')}catch(x){fail(x)}e.target.value=''};
  $('#cx').onclick=closeMod;
  $('#pf').onsubmit=async e=>{e.preventDefault();
    const options=$('#f_op').value.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const[n,...r]=l.split(':');return{name:n.trim(),values:r.join(':').split(',').map(v=>v.trim()).filter(Boolean)}}).filter(o=>o.name&&o.values.length);
    const specs=$('#f_sp').value.split('\n').map(l=>{const i=l.indexOf(':');return i>0?[l.slice(0,i).trim(),l.slice(i+1).trim()]:null}).filter(a=>a&&a[1]);
    const reviews=$('#f_rv').value.split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(a=>a[0]&&a[2]).map(a=>({name:a[0],rating:Math.max(1,Math.min(5,+a[1]||5)),text:a.slice(2).join(' | ')}));
    if(!p.images.length)return toast('Add at least one photo.');
    Object.assign(p,{name:$('#f_n').value.trim(),category:$('#f_c').value,stock:+$('#f_s').value||0,price:+$('#f_p').value||0,oldPrice:+$('#f_o').value||0,weight:+$('#f_w').value||.5,hidden:$('#f_h').value==='1',desc:$('#f_d').value.trim(),featured:$('#f_f').checked,drop:$('#f_dr').value.trim(),options,reviews,specs,sku:$('#f_k').value.trim()});
    $('#sv').disabled=true;try{await Store.saveProduct(p);await load();closeMod();toast('Product saved');shell()}catch(x){fail(x);$('#sv').disabled=false}};
}

/* ---------- categories ---------- */
function categories(){
  const wt=cats.find(c=>!c.parent&&/watch/i.test(c.name)),need=wt&&!cats.some(c=>c.parent===wt.id);
  $('#main').innerHTML=`<h1>Categories</h1>${demoNote()}${need?`<div class="note">Watches ke andar alag sections chahiye? <button class="btn sm" id="mk">Create "Strap Watches" and "Chain Watches"</button></div>`:''}<div class="bar"><button class="btn" id="nc" style="margin-left:auto">+ Add category</button></div><div class="tw"><table><tr><th></th><th>Name</th><th>Tagline</th><th>Products</th><th></th></tr>${catOrder().map(c=>`<tr><td><img src="${esc(c.image||'')}" alt=""></td><td>${c.parent?'<span style="color:var(--muted)">&nbsp;&nbsp;↳</span> ':''}<b>${esc(c.name)}</b>${c.parent?`<br><small style="color:var(--muted)">inside ${esc(catName(c.parent))}</small>`:''}</td><td>${esc(c.tagline)}</td><td>${prods.filter(p=>p.category===c.id).length}</td><td style="white-space:nowrap"><button class="btn ghost sm" data-e="${esc(c.id)}">Edit</button> <button class="btn red sm" data-d="${esc(c.id)}">Delete</button></td></tr>`).join('')||'<tr><td colspan=5 style="color:var(--muted)">No categories.</td></tr>'}</table></div>`;
  $('#nc').onclick=()=>cform();$$('[data-e]').forEach(b=>b.onclick=()=>cform(b.dataset.e));
  const mk=$('#mk');if(mk)mk.onclick=async()=>{mk.disabled=true;try{for(const[n,t]of[['Strap Watches','Leather and rubber strap watches'],['Chain Watches','Metal chain and bracelet watches']])await Store.saveCategory({id:n.toLowerCase().replace(/\s+/g,'-'),name:n,tagline:t,image:'',parent:wt.id});await load();toast('Sections created');shell()}catch(e){fail(e);mk.disabled=false}};
  $$('[data-d]').forEach(b=>b.onclick=async()=>{const id=b.dataset.d,n=prods.filter(p=>p.category===id).length,k=cats.filter(c=>c.parent===id).length;if(k)return toast('Delete or move its '+k+' sub-sections first.');if(n)return toast('Move or delete its '+n+' products first.');if(!confirm('Delete category?'))return;try{await Store.deleteCategory(id);await load();shell()}catch(e){fail(e)}});
}
function cform(id){
  const c=id?{...cats.find(x=>x.id===id)}:{id:'',name:'',tagline:'',image:'',parent:''};
  modal(`<h2>${id?'Edit':'Add'} category</h2><form id="cf"><div class="fg"><div class="fld"><label>Name *</label><input class="inp" id="c_n" value="${esc(c.name)}" required></div><div class="fld"><label>Tagline</label><input class="inp" id="c_t" value="${esc(c.tagline)}"></div><div class="fld"><label>Inside (parent section)</label><select class="sel" id="c_p"><option value="">None: main collection</option>${cats.filter(x=>!x.parent&&x.id!==c.id).map(x=>`<option value="${esc(x.id)}" ${x.id===c.parent?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div>
  <div class="fld full"><label>Cover photo (home page card; optional for sub-sections)</label><div class="imgs" id="im"></div><input type="file" id="fi" accept="image/*" hidden></div></div><div style="display:flex;gap:10px;margin-top:20px;justify-content:flex-end"><button type="button" class="btn ghost" id="cx">Cancel</button><button class="btn">Save</button></div></form>`);
  const im=()=>{$('#im').innerHTML=(c.image?`<div class="it"><img src="${esc(c.image)}" alt=""><button type="button" id="rx">×</button></div>`:'')+'<div class="add" id="ad">+</div>';if($('#rx'))$('#rx').onclick=()=>{c.image='';im()};$('#ad').onclick=()=>$('#fi').click()};im();
  $('#fi').onchange=async e=>{try{c.image=await Store.upload(e.target.files[0]);im()}catch(x){fail(x)}};$('#cx').onclick=closeMod;
  $('#cf').onsubmit=async e=>{e.preventDefault();c.parent=$('#c_p').value;if(!c.image&&!c.parent)return toast('Add a cover photo.');c.name=$('#c_n').value.trim();c.tagline=$('#c_t').value.trim();
    if(!c.id)c.id=(c.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||uid('c'))+(cats.some(x=>x.id===c.id)?'-'+uid(''):'');
    try{await Store.saveCategory(c);await load();closeMod();toast('Category saved');shell()}catch(x){fail(x)}};
}

/* ---------- orders ---------- */
function ordersView(){
  let f='';
  const draw=()=>{const l=orders.filter(o=>!f||o.status===f);
    $('#ol').innerHTML=l.map(o=>{const c=o.customer;return`<div class="ord" id="o_${esc(o.id)}"><div class="ord-h" data-o="${esc(o.id)}"><div><b style="font-size:16px">${esc(o.id)}</b> · ${esc(c.name)}<br><small style="color:var(--muted)">${fmt(o.createdAt)} · ${esc(c.city)}</small></div><div style="display:flex;gap:10px;align-items:center"><span class="pillx">${o.payment.method==='cod'?'COD':'Online'}</span><b>${money(o.total)}</b><span class="pillx s-${o.status}">${STATL[o.status]}</span></div></div>
    <div class="ord-b"><div><h4>Customer</h4><p>${esc(c.name)}<br>${esc(c.phone)}<br>${esc(c.email)}<br>${esc(c.address)}, ${esc(c.city)} <small>(${esc(c.zone)})</small>${c.notes?`<br><i>Note: ${esc(c.notes)}</i>`:''}</p><p style="margin-top:8px"><a href="https://wa.me/92${esc(c.phone.replace(/^(\+92|0092|92|0)/,''))}?text=${encodeURIComponent('Assalam o Alaikum '+c.name+', your Zauq order '+o.id+' (Rs. '+Math.round(o.total).toLocaleString('en-PK')+', '+(o.payment.method==='cod'?'Cash on Delivery':'online payment')+') has been received. Please reply YES to confirm your address: '+c.address+', '+c.city+'. Thank you for shopping with Zauq.')}" target="_blank" rel="noopener">Send confirmation on WhatsApp ↗</a></p>
    <h4 style="margin-top:14px">Payment</h4><p>${o.payment.method==='cod'?'Cash on Delivery':'Online transfer · Txn ID <b>'+esc(o.payment.txnId)+'</b>'}</p></div>
    <div><h4>Items</h4>${o.items.map(i=>`<p>${i.qty} × ${esc(i.name)} ${Object.values(i.opt||{}).length?'<small>('+Object.values(i.opt).map(esc).join(', ')+')</small>':''} — ${money(i.price*i.qty)}</p>`).join('')}<p style="margin-top:6px">Subtotal ${money(o.subtotal)}${o.discount?' · Discount −'+money(o.discount)+' ('+esc(o.coupon)+')':''} · Delivery ${money(o.shipping)}<br><b>Total ${money(o.total)}</b></p>
    <h4 style="margin-top:14px">Update</h4><div style="display:flex;gap:8px;flex-wrap:wrap"><select class="sel" data-s="${esc(o.id)}" style="width:auto">${STAT.map(s=>`<option value="${s}" ${s===o.status?'selected':''}>${STATL[s]}</option>`).join('')}</select><input class="inp" data-tr="${esc(o.id)}" placeholder="TCS tracking number" value="${esc(o.tracking||'')}" style="width:190px"><button class="btn sm" data-sv="${esc(o.id)}">Save &amp; email customer</button></div></div></div></div>`}).join('')||'<p style="padding:24px;color:var(--muted)">No orders yet.</p>';
    $$('[data-o]').forEach(h=>h.onclick=()=>h.parentElement.classList.toggle('open'));
    $$('[data-sv]').forEach(b=>b.onclick=async e=>{e.stopPropagation();const id=b.dataset.sv,o=orders.find(x=>x.id===id),st=$(`[data-s="${id}"]`).value,tr=$(`[data-tr="${id}"]`).value.trim(),prev=o.status;
      b.disabled=true;try{o.status=st;o.tracking=tr;await Store.saveOrder(o);
        if(Store.LIVE&&(st!==prev||tr)){const t=await Store.token();const r=await fetch('/api/status',{method:'POST',headers:{'Content-Type':'application/json','X-Admin-Token':'Bearer '+t},body:JSON.stringify({id})});toast(r.ok?'Saved. Customer emailed.':'Saved, but the email failed: '+((await r.json().catch(()=>({}))).error||r.status))}else toast('Saved');
        orders=await Store.orders();shell()}catch(x){fail(x);b.disabled=false}});};
  $('#main').innerHTML=`<h1>Orders</h1>${demoNote()}<div class="bar"><select class="sel" id="of"><option value="">All statuses</option>${STAT.map(s=>`<option value="${s}">${STATL[s]}</option>`).join('')}</select><button class="btn ghost" id="ex" style="margin-left:auto">Export CSV</button></div><div class="tw" id="ol"></div>`;
  $('#of').onchange=e=>{f=e.target.value;draw()};draw();
  $('#ex').onclick=()=>{const rows=[['Order','Date','Name','Phone','Email','City','Address','Payment','TxnID','Items','Total','Status','Tracking']].concat(orders.map(o=>[o.id,fmt(o.createdAt),o.customer.name,o.customer.phone,o.customer.email,o.customer.city,o.customer.address,o.payment.method,o.payment.txnId||'',o.items.map(i=>i.qty+'x '+i.name).join('; '),o.total,o.status,o.tracking||'']));
    const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='zauq-orders.csv';a.click()};
}

/* ---------- settings ---------- */
function settings(){
  const sh=S.shipping,pm=S.payment;
  $('#main').innerHTML=`<h1>Settings</h1>${demoNote()}<form id="sf">
  <h3 style="font-size:28px;margin-bottom:10px">Store</h3><div class="tw" style="padding:18px;margin-bottom:22px"><div class="fg"><div class="fld"><label>Store name</label><input class="inp" id="s_n" value="${esc(S.storeName)}"></div><div class="fld"><label>Tagline</label><input class="inp" id="s_t" value="${esc(S.tagline)}"></div>
  <div class="fld full"><label>Announcement bar (top of every page)</label><input class="inp" id="s_a" value="${esc(S.announcement)}"></div><div class="fld"><label>WhatsApp number (92…)</label><input class="inp" id="s_w" value="${esc(S.whatsapp)}"></div><div class="fld"><label>Contact email</label><input class="inp" id="s_e" value="${esc(S.email)}"></div></div></div>
  <h3 style="font-size:28px;margin-bottom:10px">Payment</h3><div class="tw" style="padding:18px;margin-bottom:22px"><div class="fg"><label><input type="checkbox" id="p_c" ${pm.cod?'checked':''}> Accept Cash on Delivery</label><label><input type="checkbox" id="p_o" ${pm.online?'checked':''}> Accept online transfer</label>
  <div class="fld full"><label>Account title</label><input class="inp" id="p_t" value="${esc(pm.accountTitle)}"></div><div class="fld full"><label>Accounts customers pay to (one per line: Name, number)</label><textarea id="p_m" rows="3">${pm.methods.map(m=>m.name+', '+m.number).join('\n')}</textarea></div></div></div>
  <h3 style="font-size:28px;margin-bottom:10px">TCS delivery charges (Rs.)</h3><div class="tw" style="padding:18px;margin-bottom:22px"><p style="color:var(--muted);margin-bottom:12px">Base rate covers up to 1&nbsp;kg. Extra rate is added for each additional kg. Check current rates on tcsexpress.com or your TCS account.</p><div class="fg" style="grid-template-columns:repeat(3,1fr)">
  ${[['major','Major city'],['secondary','Other city'],['remote','Remote area']].map(([k,l])=>`<div class="fld"><label>${l} · base</label><input class="inp" type="number" id="h_${k}" value="${sh[k]}"></div>`).join('')}
  ${[['extraMajor','Major'],['extraSecondary','Other'],['extraRemote','Remote']].map(([k,l])=>`<div class="fld"><label>${l} · per extra kg</label><input class="inp" type="number" id="h_${k}" value="${sh[k]}"></div>`).join('')}
  <div class="fld"><label>Free delivery over (0 = off)</label><input class="inp" type="number" id="h_freeOver" value="${sh.freeOver}"></div><div class="fld"><label>COD fee charged to customer</label><input class="inp" type="number" id="h_codFee" value="${sh.codFee}"></div></div></div>
  <h3 style="font-size:28px;margin-bottom:10px">Discount codes</h3><div class="tw" style="padding:18px;margin-bottom:22px"><p style="color:var(--muted);margin-bottom:10px">One per line: CODE, percent or fixed, value, minimum order (optional). Example: <b>ZAUQ10, percent, 10, 2000</b> or <b>WELCOME, fixed, 300</b>. Delete the line to disable a code.</p><textarea id="cp_t" rows="3">${esc((S.coupons||[]).map(c=>[c.code,c.type,c.value,c.min||0].join(', ')).join('\n'))}</textarea></div>
  <h3 style="font-size:28px;margin-bottom:10px">Trust &amp; community</h3><div class="tw" style="padding:18px;margin-bottom:22px"><div class="fld"><label>Founders / team (About page). One per line: Name | Role | short line</label><textarea id="fnd" rows="3" placeholder="Zohaib Majeed | Founder | Picks every piece by hand">${esc(S.founders||'')}</textarea></div><div class="fld"><label>Referral code (shown after an order, friends use it). Also add it in Discount codes above.</label><input class="inp" id="rf" value="${esc(S.referralCode||'')}" placeholder="FRIEND5"></div><div class="fld"><label>Customer proof photos (WhatsApp / Instagram review screenshots). One image link per line</label><textarea id="prf" rows="3">${esc((S.proofs||[]).join('\n'))}</textarea><input type="file" id="prfi" accept="image/*" multiple style="margin-top:8px"></div></div>
  <h3 style="font-size:28px;margin-bottom:10px">Sale banner (home page countdown)</h3><div class="tw" style="padding:18px;margin-bottom:22px"><div class="fg"><div class="fld"><label>Banner headline (empty = no banner)</label><input class="inp" id="sl_t" value="${esc((S.sale||{}).text||'')}" placeholder="Winter Sale — up to 30% off"></div><div class="fld"><label>Sale ends</label><input class="inp" type="datetime-local" id="sl_e" value="${esc((S.sale||{}).endsAt||'')}"></div><div class="fld"><label>Instagram username</label><input class="inp" id="ig" value="${esc(S.instagram||'')}"></div><div class="fld"><label>WhatsApp channel link</label><input class="inp" id="chl" value="${esc(S.channelUrl||'')}" placeholder="https://whatsapp.com/channel/..."></div><div class="fld"><label>Channel discount % (shown to visitors)</label><input class="inp" type="number" id="chp" value="${esc(S.channelPct||10)}"></div><div class="fld"><label>Current Drop name</label><input class="inp" id="dn" value="${esc((S.drop||{}).name||'')}" placeholder="Drop 001"></div><div class="fld"><label>Drop headline</label><input class="inp" id="dt" value="${esc((S.drop||{}).text||'')}" placeholder="Limited stock. Once it is gone, it is gone."></div><div class="fld"><label>Drop ends / next drop at</label><input class="inp" type="datetime-local" id="de" value="${esc((S.drop||{}).endsAt||'')}"></div></div></div>
  <h3 style="font-size:28px;margin-bottom:10px">Page texts &amp; tracking</h3><div class="tw" style="padding:18px;margin-bottom:22px"><div class="fld"><label>Delivery policy</label><textarea id="po_d" rows="4">${esc(S.policies.delivery)}</textarea></div><div class="fld" style="margin-top:12px"><label>Returns &amp; exchange policy</label><textarea id="po_r" rows="4">${esc(S.policies.returns)}</textarea></div><div class="fld" style="margin-top:12px"><label>About us</label><textarea id="po_a" rows="3">${esc(S.policies.about)}</textarea></div><div class="fld" style="margin-top:12px"><label>FAQ on home page (one per line:  Question | Answer)</label><textarea id="faq" rows="6">${esc(S.faq||'')}</textarea></div><div class="fld" style="margin-top:12px"><label>Facebook / Instagram Pixel ID (numbers only, optional)</label><input class="inp" id="px" value="${esc(S.pixelId||'')}"></div></div>
  <button class="btn">Save settings</button> ${Store.LIVE?'':'<button type="button" class="btn red" id="rs" style="margin-left:8px">Reset demo data</button>'}</form>`;
  $('#sf').onsubmit=async e=>{e.preventDefault();const g=id=>$('#'+id).value.trim(),n=id=>+$('#'+id).value||0;
    const ns={...S,storeName:g('s_n')||'Zauq',tagline:g('s_t'),announcement:g('s_a'),whatsapp:g('s_w').replace(/\D/g,''),email:g('s_e'),
      payment:{cod:$('#p_c').checked,online:$('#p_o').checked,accountTitle:g('p_t'),methods:g('p_m').split('\n').map(l=>l.split(',').map(x=>x.trim())).filter(a=>a[0]&&a[1]).map(a=>({name:a[0],number:a[1]}))},
      shipping:Object.fromEntries(['major','secondary','remote','extraMajor','extraSecondary','extraRemote','freeOver','codFee'].map(k=>[k,n('h_'+k)]))};
    ns.sale={text:g('sl_t'),endsAt:g('sl_e')};ns.instagram=g('ig').replace('@','');ns.channelUrl=g('chl');ns.channelPct=+g('chp')||10;ns.drop={name:g('dn'),text:g('dt'),endsAt:g('de')};ns.faq=g('faq');ns.founders=$('#fnd').value.trim();ns.referralCode=g('rf').toUpperCase();ns.proofs=$('#prf').value.split('\n').map(x=>x.trim()).filter(Boolean);
    ns.pixelId=g('px').replace(/\D/g,'');ns.policies={delivery:g('po_d'),returns:g('po_r'),about:g('po_a')};
    ns.coupons=g('cp_t').split('\n').map(l=>l.split(',').map(x=>x.trim())).filter(a=>a[0]&&a[2]).map(a=>({code:a[0].toUpperCase(),type:a[1]==='fixed'?'fixed':'percent',value:+a[2]||0,min:+a[3]||0,active:true}));
    if(!ns.payment.cod&&!ns.payment.online)return toast('Enable at least one payment method.');
    try{await Store.saveSettings(ns);S=await Store.settings();toast('Settings saved')}catch(x){fail(x)}};
  $('#prfi').onchange=async e=>{toast('Uploading…');try{for(const f of e.target.files){const u=await Store.upload(f);$('#prf').value=($('#prf').value.trim()+'\n'+u).trim()}toast('Added. Press Save settings.')}catch(x){fail(x)}e.target.value=''};
  const rs=$('#rs');if(rs)rs.onclick=async()=>{if(confirm('Reset everything to the sample data?')){await Store.resetDemo();await load();shell()}};
}
start();
})();
