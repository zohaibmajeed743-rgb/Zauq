/* Zauq storefront pages */
(function(){
const{$,$$,money,esc,Store,Cart,card,toast,page}=Z;
const kids=(cs,id)=>cs.filter(c=>c.parent===id),ids=(cs,id)=>[id].concat(kids(cs,id).map(c=>c.id));
const withCat=async ps=>{const c=await Store.categories(),m=Object.fromEntries(c.map(x=>[x.id,x.name]));return ps.map(p=>Object.assign({},p,{catName:m[p.category]||''}))};

const WATCH='<i class="xl l-strap t"></i><i class="xl l-strap b"></i><i class="xl l-back"></i><i class="xl l-case"></i><i class="xl l-dial"></i><i class="xl l-ticks"></i><div class="xl l-hands"><i class="hh"></i><i class="hm"></i></div><i class="xl l-glass"></i><i class="xl l-crown"></i>';
const OPTS={
  dial:[['Forest','#1E4A34','#357a56','#f3edd8'],['Cream','#EFE6CB','#FBF6E6','#1c2a22'],['Midnight','#101820','#243445','#f3edd8'],['Sand','#CDBB92','#E6D8B4','#2b2416']],
  strap:[['Tan','#9b6a3c','#6b4423'],['Black','#2a2a2a','#111'],['Green','#3c8860','#1f5a3c'],['Brown','#6a4630','#3b2415']],
  case:[['Steel','#e7e0c9','#8c8772'],['Gold','#f0d78c','#9a7a32'],['Rose','#f0c4b0','#a06a58']]};
page.home=async function(){
  const[cats,all,S]=await Promise.all([Store.categories(),Store.products(),Store.settings()]);
  const prods=await withCat(all),tops=cats.filter(c=>!c.parent);
  $('#heroSub').textContent=S.tagline;
  $('#xwin').innerHTML=WATCH;
  /* real-photo hero: if img/hero-watch.png exists (transparent cutout, watch upright), split THAT photo instead of the drawn watch */
  await new Promise(r=>{const im=new Image(),t=setTimeout(r,1800);im.onerror=()=>{clearTimeout(t);r()};im.onload=()=>{clearTimeout(t);const w=$('#xwin');w.classList.add('photo');w.style.setProperty('--ph','url(/img/hero-watch.png)');
    w.insertAdjacentHTML('beforeend','<i class="xl ph ph-t l-strap t"></i><i class="xl ph ph-m l-case"></i><i class="xl ph ph-b l-strap b"></i><i class="xl ph ph-g l-glass"></i>');r()};im.src='img/hero-watch.png'});
  /* categories */
  $('#catGrid').innerHTML=tops.map((c,i)=>`<a class="cat-card" href="shop.html?cat=${esc(c.id)}" data-reveal style="--d:${i*90}ms"><img src="${esc(c.image)}" alt="" loading="lazy"><div class="cat-info"><span class="cat-n">0${i+1}</span><h3>${esc(c.name)}</h3><p>${esc(c.tagline)}</p><span class="cat-go">Explore <i>→</i></span></div></a>`).join('');
  const words=tops.map(c=>`<span>${esc(c.name)}</span>`).join('');
  $('#mq').innerHTML=words.repeat(Math.max(2,Math.ceil(8/Math.max(1,tops.length)))*2);
  const feat=prods.filter(p=>p.featured);const fl=(feat.length>=4?feat:prods).slice(0,10);
  $('#hsTrack').innerHTML=fl.map(card).join('');
  const st=[[prods.length,'Pieces'],[tops.length,'Collections'],[2,'Ways to pay'],['TCS','Nationwide delivery']];
  $('#stats').innerHTML=st.map(s=>`<div class="stat" data-reveal><b ${typeof s[0]==='number'?`data-count="${s[0]}"`:''}>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join('');
  $('#ctaBtn').href=tops[0]?'shop.html?cat='+tops[0].id:'shop.html';
  Z.FX.refresh();
  if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  /* exploded watch: scroll-scrubbed */
  const wi=$('#xwin'),L=$$('.xl',wi),sz=wi.offsetWidth/560;
  const zmap=[['l-back',0],['l-case',70],['l-dial',150],['l-ticks',190],['l-hands',260],['l-glass',360],['l-crown',70]];
  gsap.set(L,{z:0});
  gsap.from('.xw',{opacity:0,scale:.7,duration:1.6,ease:'expo.out',delay:.5});
  if(!wi.classList.contains('photo')){gsap.from('#xwin .l-strap.t',{yPercent:-30,opacity:0,duration:1.5,ease:'expo.out',delay:.7});gsap.from('#xwin .l-strap.b',{yPercent:30,opacity:0,duration:1.5,ease:'expo.out',delay:.7});gsap.from('#xwin .l-case,#xwin .l-dial,#xwin .l-ticks',{scale:.8,opacity:0,duration:1.6,ease:'expo.out',delay:.5,stagger:.08});gsap.from('#xwin .l-hands',{rotate:-120,opacity:0,duration:2,ease:'expo.out',delay:1})}
  if(wi.classList.contains('photo')){gsap.from('#xwin .ph-t',{yPercent:-22,opacity:0,duration:1.5,ease:'expo.out',delay:.7});gsap.from('#xwin .ph-b',{yPercent:22,opacity:0,duration:1.5,ease:'expo.out',delay:.7});gsap.from('#xwin .ph-m',{scale:.86,rotate:-6,opacity:0,duration:1.7,ease:'expo.out',delay:.55})}
  gsap.from('.xtext>*',{opacity:0,y:40,duration:1.1,stagger:.12,delay:.4,ease:'power3.out'});
  const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#xhero',start:'top top',end:'bottom bottom',scrub:.9}});
  tl.to('.xtext',{opacity:0,y:-60,duration:.12},.0)
    .to(wi,{rotateX:60,rotateZ:-36,duration:.5,ease:'power2.inOut'},.06)
    .to('#xwin .l-strap.t',{y:-110*sz,duration:.45,ease:'power2.inOut'},.3)
    .to('#xwin .l-strap.b',{y:110*sz,duration:.45,ease:'power2.inOut'},.3);
  zmap.forEach(([c,z])=>{if(z)tl.to('#xwin .'+c,{z:z*sz*1.15,duration:.5,ease:'power2.inOut'},.3)});
  $$('.xcap li').forEach((li,i)=>{const at=.46+i*.105;tl.fromTo(li,{opacity:0,y:30},{opacity:1,y:0,duration:.035},at).to(li,{opacity:0,y:-30,duration:.03},at+.07)});
  tl.to(wi,{rotateZ:-52,duration:.5,ease:'power1.inOut'},.5);
  gsap.to('.marquee div',{xPercent:-8,ease:'none',scrollTrigger:{trigger:'.marquee',scrub:true}});
  gsap.to('.bt1',{xPercent:-14,ease:'none',scrollTrigger:{trigger:'.bigtxt',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.fromTo('.bt2',{xPercent:-14},{xPercent:4,ease:'none',scrollTrigger:{trigger:'.bigtxt',start:'top bottom',end:'bottom top',scrub:true}});
  $$('[data-count]').forEach(el=>{const n=+el.dataset.count,o={v:0};ScrollTrigger.create({trigger:el,start:'top 88%',once:true,onEnter:()=>gsap.to(o,{v:n,duration:1.8,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)})})});
  gsap.from('.cta-band h2',{yPercent:30,opacity:0,scrollTrigger:{trigger:'.cta-band',start:'top 75%',scrub:.6,end:'top 35%'}});
  gsap.matchMedia().add('(min-width:801px)',()=>{
    const tr=$('#hsTrack'),dist=()=>Math.max(0,tr.scrollWidth-innerWidth);
    if(dist()<10)return;
    gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#hs',start:'top top',end:()=>'+='+dist(),pin:true,scrub:.7,invalidateOnRefresh:true}});
  });
};

page.shop=async function(){
  const[cats,all]=await Promise.all([Store.categories(),Store.products()]);
  const prods=await withCat(all),u=new URLSearchParams(location.search),PER=12;
  const top=Math.max(1000,Math.ceil(Math.max(...prods.map(p=>p.price),1000)/500)*500);
  let st={cat:u.get('cat')||'',all:u.get('all')==='1',q:(u.get('q')||'').toLowerCase(),sort:'feat',min:+u.get('min')||0,max:u.get('max')?+u.get('max'):0,stock:false,sale:false,n:PER};
  $('#pr').max=top;$('#q').value=st.q;
  const filt=()=>{let l=prods.filter(p=>(!st.cat||ids(cats,st.cat).includes(p.category))&&(!st.q||(p.name+' '+p.desc).toLowerCase().includes(st.q))&&p.price>=st.min&&(!st.max||p.price<=st.max)&&(!st.stock||(p.stock|0)>0)&&(!st.sale||p.oldPrice>p.price));
    if(st.sort==='lo')l.sort((a,b)=>a.price-b.price);else if(st.sort==='hi')l.sort((a,b)=>b.price-a.price);else if(st.sort==='new')l.sort((a,b)=>(b.createdAt||0)-(a.createdAt||0));return l};
  const draw=()=>{
    const c=cats.find(x=>x.id===st.cat),par=c&&c.parent?cats.find(x=>x.id===c.parent):null,ch=c?kids(cats,c.id):[],pick=!!c&&ch.length>0&&!st.all&&!st.q;
    $('#shopTitle').textContent=c?c.name:'All pieces';$('#shopSub').textContent=pick?'Choose a style':(c?c.tagline:'Everything we carry, in one place.');document.title=(c?c.name:'Shop')+' — Zauq';
    $('#cr1').hidden=!c;$('#cr2').textContent=c?(par?par.name+' / ':'')+c.name:'';
    let sp=$('#subpick');if(!sp){sp=document.createElement('div');sp.id='subpick';sp.className='wrap';$('.shop-l').before(sp)}
    sp.hidden=!pick;$('.shop-l').style.display=pick?'none':'';
    if(pick)sp.innerHTML='<div class="cats">'+ch.map((x,i)=>`<a class="cat-card" href="shop.html?cat=${esc(x.id)}" style="${x.image?'':'background:linear-gradient(160deg,#1E4A34,#0E2A1D)'}">${x.image?`<img src="${esc(x.image)}" alt="" loading="lazy">`:''}<div class="cat-info"><span class="cat-n">0${i+1}</span><h3>${esc(x.name)}</h3><p>${prods.filter(p=>p.category===x.id).length} pieces${x.tagline?' · '+esc(x.tagline):''}</p><span class="cat-go">Explore <i>→</i></span></div></a>`).join('')+`</div><p style="text-align:center;margin-top:26px"><a class="btn ghost" href="shop.html?cat=${esc(c.id)}&all=1">View all ${esc(c.name)} (${prods.filter(p=>ids(cats,c.id).includes(p.category)).length})</a></p>`;
    $('#fcats').innerHTML=`<button class="fc ${st.cat?'':'on'}" data-c="">All <small>${prods.length}</small></button>`+cats.filter(x=>!x.parent).map(x=>`<button class="fc ${st.cat===x.id?'on':''}" data-c="${esc(x.id)}">${esc(x.name)} <small>${prods.filter(p=>ids(cats,x.id).includes(p.category)).length}</small></button>`+kids(cats,x.id).map(k=>`<button class="fc sub ${st.cat===k.id?'on':''}" data-c="${esc(k.id)}">${esc(k.name)} <small>${prods.filter(p=>p.category===k.id).length}</small></button>`).join('')).join('');
    $('#pmin').value=st.min||'';$('#pmax').value=st.max||'';$('#pr').value=st.max||top;$('#prv').textContent='Up to '+money(st.max||top);
    const l=filt(),shown=l.slice(0,st.n);
    $('#shopGrid').innerHTML=shown.length?shown.map(card).join(''):'<div class="empty" style="grid-column:1/-1"><h3>No pieces found</h3><p>Try removing a filter.</p></div>';
    $('#count').innerHTML='<b>'+l.length+'</b> piece'+(l.length===1?'':'s');
    $('#more').hidden=l.length<=st.n;$('#more').textContent='Load more ('+(l.length-st.n)+' left)';
    const cp=[];if(st.q)cp.push(['q','Search: '+st.q]);if(st.min)cp.push(['min','From '+money(st.min)]);if(st.max)cp.push(['max','Up to '+money(st.max)]);if(st.stock)cp.push(['stock','In stock']);if(st.sale)cp.push(['sale','On sale']);
    $('#chips').innerHTML=cp.map(x=>`<button class="chp" data-x="${x[0]}">${esc(x[1])} ✕</button>`).join('');
    Z.FX.refresh();
  };
  const reset=()=>{st.n=PER;draw()};
  $('#fcats').onclick=e=>{const b=e.target.closest('.fc');if(!b)return;st.cat=b.dataset.c;st.all=false;history.replaceState(null,'','shop.html'+(st.cat?'?cat='+st.cat:''));$('#fl').classList.remove('on');$('#fov').classList.remove('on');reset()};
  $('#q').oninput=e=>{st.q=e.target.value.trim().toLowerCase();reset()};
  $('#sort').onchange=e=>{st.sort=e.target.value;reset()};
  $('#pmin').onchange=e=>{st.min=+e.target.value||0;reset()};$('#pmax').onchange=e=>{st.max=+e.target.value||0;reset()};
  $('#pr').oninput=e=>{st.max=+e.target.value>=top?0:+e.target.value;$('#prv').textContent='Up to '+money(e.target.value);st.n=PER;const l=filt(),sh=l.slice(0,st.n);$('#pmax').value=st.max||'';$('#shopGrid').innerHTML=sh.map(card).join('');$('#count').innerHTML='<b>'+l.length+'</b> pieces';$('#more').hidden=l.length<=st.n;Z.FX.refresh()};
  $('#so').onchange=e=>{st.stock=e.target.checked;reset()};$('#sl').onchange=e=>{st.sale=e.target.checked;reset()};
  $('#more').onclick=()=>{st.n+=PER;draw()};
  $('#chips').onclick=e=>{const b=e.target.closest('.chp');if(!b)return;const k=b.dataset.x;if(k==='q'){st.q='';$('#q').value=''}else if(k==='min')st.min=0;else if(k==='max')st.max=0;else{st[k]=false;$('#'+(k==='stock'?'so':'sl')).checked=false}reset()};
  $('#fclr').onclick=()=>{st={...st,q:'',min:0,max:0,stock:false,sale:false,cat:'',all:false,n:PER};$('#q').value='';$('#so').checked=$('#sl').checked=false;history.replaceState(null,'','shop.html');draw()};
  const fo=()=>{$('#fl').classList.toggle('on');$('#fov').classList.toggle('on')};$('#fbtn').onclick=fo;$('#fcl').onclick=fo;$('#fov').onclick=fo;
  draw();
  if(window.gsap)gsap.from('.shop-h h1',{yPercent:40,opacity:0,duration:1.1,ease:'expo.out'});
};

page.product=async function(){
  const id=new URLSearchParams(location.search).get('id'),p0=await Store.product(id);
  if(!p0||p0.hidden){$('#pd').innerHTML='<div class="empty" style="grid-column:1/-1"><h3>Piece not found</h3><a class="btn" href="shop.html">Back to shop</a></div>';return}
  const[p]=await withCat([p0]),S=await Store.settings(),opt={};
  (p.options||[]).forEach(o=>opt[o.name]=o.values[0]);
  const off=p.oldPrice>p.price?Math.round(100-p.price/p.oldPrice*100):0,out=(p.stock|0)<1;let qty=1;
  document.title=p.name+' — '+S.storeName;
  Z.seo({title:p.name+' | '+S.storeName,desc:p.desc||(p.name+' — available at '+S.storeName+'. Cash on Delivery across Pakistan.'),image:p.images&&p.images[0],type:'product',query:'?id='+encodeURIComponent(p.id),
    ld:{'@context':'https://schema.org','@type':'Product',name:p.name,description:String(p.desc||p.name).slice(0,300),image:(p.images||[]).filter(x=>/^https?:/.test(x)),brand:{'@type':'Brand',name:S.storeName},offers:{'@type':'Offer',url:location.origin+location.pathname+'?id='+encodeURIComponent(p.id),priceCurrency:'PKR',price:String(Math.round(p.price)),availability:out?'https://schema.org/OutOfStock':'https://schema.org/InStock',itemCondition:'https://schema.org/NewCondition'}}});
  $('#pd').innerHTML=`<div class="gal"><div class="thumbs">${p.images.map((s,i)=>`<button class="${i?'':'on'}" data-i="${i}"><img src="${esc(s)}" alt=""></button>`).join('')}</div><div class="main-im" data-reveal><img id="mainImg" src="${esc(p.images[0])}" alt="${esc(p.name)}"></div></div>
  <div class="pd-info"><a class="eyebrow" href="shop.html?cat=${esc(p.category)}">${esc(p.catName)}</a><h1 data-reveal>${esc(p.name)}</h1>
  <div class="price">${money(p.price)}${off?`<s>${money(p.oldPrice)}</s><em>SAVE ${off}%</em>`:''}</div>
  <p class="desc">${esc(p.desc)}</p>
  ${(p.options||[]).map(o=>`<div class="opt"><h5>${esc(o.name)}</h5><div class="chips" data-o="${esc(o.name)}">${o.values.map((v,i)=>`<button class="chip ${i?'':'on'}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div></div>`).join('')}
  <div class="stock ${out?'out':''}">${out?'Currently sold out':((p.stock|0)<=5?'Only '+p.stock+' left':'In stock')}</div>
  <div class="buy"><div class="qty"><button id="qm">−</button><span id="qv">1</span><button id="qp">+</button></div><button class="btn" id="add" ${out?'disabled':''} style="flex:1">Add to cart</button></div>
  <button class="btn ghost block" id="now" style="margin-top:12px" ${out?'disabled':''}>Buy now</button>
  <div class="notes"><div><b>Delivery</b><span>TCS to your door, 2–5 working days</span></div><div><b>Payment</b><span>Cash on Delivery or online transfer</span></div>${S.whatsapp?`<div><b>Questions?</b><a href="https://wa.me/${esc(S.whatsapp)}?text=${encodeURIComponent('Hi, I am interested in: '+p.name)}" target="_blank" rel="noopener" style="text-decoration:underline">Ask on WhatsApp</a></div>`:''}</div></div>`;
  $$('.thumbs button').forEach(b=>b.onclick=()=>{$$('.thumbs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');const m=$('#mainImg');m.style.opacity=0;setTimeout(()=>{m.src=p.images[b.dataset.i];m.style.opacity=1},180)});
  $('#mainImg').style.transition='opacity .25s,transform .6s';
  $$('.chips').forEach(c=>c.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;$$('.chip',c).forEach(x=>x.classList.remove('on'));b.classList.add('on');opt[c.dataset.o]=b.dataset.v});
  $('#qm').onclick=()=>$('#qv').textContent=qty=Math.max(1,qty-1);$('#qp').onclick=()=>$('#qv').textContent=qty=Math.min(p.stock||1,qty+1);
  $('#add').onclick=e=>{const b=e.currentTarget;Cart.add(p.id,qty,opt);Z.flyToCart&&Z.flyToCart(b);const t=b.textContent;b.classList.add('added');b.textContent='Added \u2713';setTimeout(()=>{b.classList.remove('added');b.textContent=t},1500);setTimeout(()=>Z.openCart(),700)};
  $('#now').onclick=()=>{Cart.add(p.id,qty,opt);Z.go?Z.go('checkout.html'):location.href='checkout.html'};
  const rel=(await withCat((await Store.products()).filter(x=>x.category===p.category&&x.id!==p.id))).slice(0,4);
  $('#related').innerHTML=rel.length?rel.map(card).join(''):'';$('#relWrap').hidden=!rel.length;
};

page.checkout=async function(){
  const S=await Store.settings(),lines=(await Cart.lines());
  if(!lines.length){$('#coWrap').innerHTML='<div class="empty" style="grid-column:1/-1"><h3>Your cart is empty</h3><a class="btn" href="shop.html">Start shopping</a></div>';return}
  const pm=S.payment,methods=[];
  if(pm.cod)methods.push('cod');if(pm.online)methods.push('online');
  let method=methods[0]||'cod',zone='',coupon='';
  $('#zone').innerHTML=`<option value="">Select delivery area</option><option value="major">Major city (${S.majorCities.slice(0,6).join(', ')}…)</option><option value="secondary">Other city / town</option><option value="remote">Remote area (GB, AJK, interior Balochistan)</option>`;
  $('#payOpts').innerHTML=(pm.cod?`<label class="pay"><input type="radio" name="pm" value="cod" ${method==='cod'?'checked':''}><span><b>Cash on Delivery</b><small>Pay the courier when your order arrives${S.shipping.codFee?' (+'+money(S.shipping.codFee)+' COD fee)':''}.</small></span></label>`:'')+
   (pm.online?`<label class="pay"><input type="radio" name="pm" value="online" ${method==='online'?'checked':''}><span><b>Online transfer</b><small>${pm.methods.map(m=>esc(m.name)).join(' / ')} — pay now, then enter the transaction ID.</small></span></label>`:'');
  const draw=async()=>{
    const t=await Cart.totals(zone,method,coupon);
    $('#sumLines').innerHTML=t.lines.map(l=>`<div class="line" style="grid-template-columns:60px 1fr auto"><img src="${esc(l.p.images[0])}" style="width:60px;height:72px" alt=""><div><h4>${esc(l.p.name)} × ${l.qty}</h4><small>${Object.entries(l.opt).map(e=>esc(e[0])+': '+esc(e[1])).join(' · ')}</small></div><b>${money(l.p.price*l.qty)}</b></div>`).join('');
    $('#sumTot').innerHTML=`<div class="row"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>${t.discount?`<div class="row"><span>Discount (${esc(coupon)})</span><span>− ${money(t.discount)}</span></div>`:''}<div class="row"><span>Delivery (TCS)</span><span>${zone?(t.shipping?money(t.shipping):'Free'):'Select area'}</span></div><div class="row tot"><span>Total</span><span>${money(t.total)}</span></div>`;
    $('#payBox').innerHTML=method==='online'?`<div class="paybox">Send <b>${money(t.total)}</b> to:${pm.methods.map(m=>`<strong>${esc(m.number)}</strong><span style="opacity:.8">${esc(m.name)} · ${esc(pm.accountTitle)}</span>`).join('<br>')}<p style="margin-top:10px;opacity:.85;font-size:13px">After paying, enter the transaction ID below. We confirm payment before dispatch.</p></div><div class="fld" style="margin-top:14px"><label>Transaction ID *</label><input class="inp" id="txn" placeholder="e.g. 8432719560"></div>`:'';
  };
  $('#zone').onchange=e=>{zone=e.target.value;draw()};
  $('#payOpts').onchange=e=>{method=e.target.value;draw()};
  if(S.channelUrl&&$('#cpIn'))$('#cpIn').closest('.fld,div').insertAdjacentHTML('beforebegin',`<div class="chbox">Get <b>${S.channelPct||10}% off</b>: <a target="_blank" rel="noopener" href="${esc(S.channelUrl)}">join our WhatsApp channel</a> and use the member code from the pinned message.</div>`);
  $('#cpBtn').onclick=async()=>{const v=$('#cpIn').value.trim(),raw=await Cart.totals(zone,method),m=$('#cpMsg');
    if(!v){coupon='';m.textContent='';return draw()}
    const r=Store.couponCalc(v,raw.subtotal,S);if(r.error){coupon='';m.style.color='#a33';m.textContent=r.error}else{coupon=r.code;m.style.color='var(--green)';m.textContent='Code applied: you save '+money(r.discount)}draw()};
  draw();
  const btn=$('#place'),err=$('#err');
  $('#coForm').onsubmit=async e=>{e.preventDefault();err.textContent='';
    const g=id=>($('#'+id).value||'').trim(),phone=g('phone').replace(/[\s-]/g,''),email=g('email');
    if(g('hp'))return;
    if(g('name').length<3)return err.textContent='Please enter your full name.';
    if(!/^(\+92|0092|92|0)?3\d{9}$/.test(phone))return err.textContent='Enter a valid mobile number, e.g. 0300 1234567.';
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return err.textContent='Enter a valid email — your confirmation is sent there.';
    if(!zone)return err.textContent='Please select your delivery area.';
    if(g('city').length<2||g('address').length<10)return err.textContent='Please enter your city and complete address.';
    if(method==='online'&&g('txn').length<5)return err.textContent='Please enter the transaction ID of your payment.';
    btn.disabled=true;btn.textContent='Placing order…';
    try{
      const r=await Store.placeOrder({items:Cart.items.map(i=>({id:i.id,qty:i.qty,opt:i.opt})),customer:{name:g('name'),phone,email,city:g('city'),zone,address:g('address'),notes:g('notes')},payment:{method,txnId:method==='online'?g('txn'):''},coupon});
      Z.ls.set('zq_last',{id:r.id,order:r.order||null,method,email,emailed:r.emailed});Cart.clear();Z.go?Z.go('success.html'):location.href='success.html';
    }catch(ex){err.textContent=ex.message;btn.disabled=false;btn.textContent='Place order'}
  };
};

page.success=async function(){
  const l=Z.ls.get('zq_last'),S=await Store.settings();
  if(!l){$('#okWrap').innerHTML='<h1>No recent order</h1><p style="margin:14px 0 24px">Browse our collections.</p><a class="btn" href="shop.html">Shop</a>';return}
  $('#orderId').textContent=l.id;$('#okMail').textContent=l.email;if(l.emailed===false){const m=$('#okMail').parentNode;m.innerHTML=m.innerHTML.replace(/A confirmation email is on its way to <b id="okMail">.*?<\/b>\.[^<]*?folder[^<]*?spam[^<]*?\./,'Please save this Order ID. We will contact you on your phone to confirm.');}
  $('#okNext').innerHTML=l.method==='online'?'We will verify your payment (usually within a few hours) and email you once your order is confirmed and dispatched.':'We will confirm your order by phone or email, then dispatch it through TCS. Please keep the amount ready for the courier.';
  $('#okTrack').href='track.html?id='+encodeURIComponent(l.id);if(l.order)Z.track('Purchase',{value:l.order.total,currency:'PKR'});
  if(S.referralCode&&S.whatsapp){const t='I just ordered from Zauq. Use code '+S.referralCode+' for a discount on your order: '+location.origin;$('#okNext').closest('.box').insertAdjacentHTML('afterend',`<div class="refbox"><b>Share with a friend</b><span>Give them code <b>${esc(S.referralCode)}</b> for a discount.</span><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t)}">Share on WhatsApp</a></div>`)}
  if(S.whatsapp){const o=l.order,t='Hi Zauq, I placed order '+l.id+(o?' (Rs. '+Math.round(o.total).toLocaleString('en-PK')+', '+(l.method==='online'?'online payment':'Cash on Delivery')+')':'')+'. Please confirm my order.';const w=$('#okWa');w.href='https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent(t);w.textContent='Confirm on WhatsApp';w.className='btn';$('#okTrack').className='btn ghost'}
  $('#okNext').insertAdjacentHTML('beforeend',' <br><br><b>Tap &ldquo;Confirm on WhatsApp&rdquo; below</b> so we can reach you on WhatsApp as well. Your order is already saved either way.');
};

/* product extras: reviews, wishlist, zoom, recently viewed */
const _prod=page.product;
page.product=async function(){
  await _prod();
  const id=new URLSearchParams(location.search).get('id'),p=await Store.product(id);if(!p||p.hidden||!$('.pd-info'))return;
  Z.track('ViewContent',{content_ids:[p.id],content_name:p.name,value:p.price,currency:'PKR'});
  /* wishlist button */
  $('.buy').insertAdjacentHTML('beforeend',`<button class="heart-lg ${Z.Wish.has(p.id)?'on':''}" data-wish="${esc(p.id)}" aria-label="Save to wishlist">♥</button>`);
  /* reviews */
  const rv=(p.reviews||[]).filter(r=>r.text);
  if(rv.length){const avg=rv.reduce((a,r)=>a+r.rating,0)/rv.length,st=n=>'★'.repeat(Math.round(n))+'☆'.repeat(5-Math.round(n));
    $('.pd-info h1').insertAdjacentHTML('afterend',`<div class="stars"><span>${st(avg)}</span> ${avg.toFixed(1)} · ${rv.length} review${rv.length>1?'s':''}</div>`);
    $('.pd-info').insertAdjacentHTML('beforeend',`<div class="reviews"><h3>What customers say</h3>${rv.map(r=>`<div class="rev"><div class="stars"><span>${st(r.rating)}</span> <b>${esc(r.name)}</b></div><p>${esc(r.text)}</p></div>`).join('')}</div>`)}
  /* zoom + lightbox */
  const mi=$('.main-im');if(mi){const im=$('#mainImg');
    mi.addEventListener('mousemove',e=>{const r=mi.getBoundingClientRect();im.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%'});
    mi.onclick=()=>{const lb=document.createElement('div');lb.className='lb';lb.innerHTML=`<img src="${esc(im.src)}" alt=""><button aria-label="Close">✕</button>`;lb.onclick=()=>lb.remove();document.body.appendChild(lb)}}
  /* recently viewed */
  let rec=Z.ls.get('zq_recent',[]);const others=rec.filter(x=>x!==p.id);rec=[p.id].concat(others).slice(0,10);Z.ls.set('zq_recent',rec);
  const rp=(await withCat((await Promise.all(others.slice(0,4).map(x=>Store.product(x)))).filter(x=>x&&!x.hidden)));
  if(rp.length){$('main').insertAdjacentHTML('beforeend',`<section class="sec" style="padding-top:20px"><div class="wrap"><div class="sec-head"><h2 data-reveal>Recently viewed</h2></div><div class="grid">${rp.map(card).join('')}</div></div></section>`);Z.FX.refresh()}
};

page.wishlist=async function(){
  const all=await withCat(await Store.products()),l=all.filter(p=>Z.Wish.has(p.id));
  $('#wlGrid').innerHTML=l.length?l.map(card).join(''):'<div class="empty" style="grid-column:1/-1"><h3>Nothing saved yet</h3><p>Tap the heart on any piece to keep it here.</p><a class="btn" style="margin-top:18px" href="shop.html">Browse pieces</a></div>';
  Z.FX.refresh();
};

page.policy=async function(){
  const S=await Store.settings(),k=new URLSearchParams(location.search).get('p')||'delivery';
  const T={delivery:'Delivery',returns:'Returns & exchange',about:'About & contact'};
  document.title=(T[k]||'Info')+' — '+S.storeName;
  $('#polTabs').innerHTML=Object.keys(T).map(x=>`<a class="pill ${x===k?'on':''}" href="policy.html?p=${x}">${T[x]}</a>`).join('');
  $('#polTitle').textContent=T[k]||'Info';
  $('#polBody').textContent=(S.policies&&S.policies[k])||'';
  if(k==='about'){const f=String(S.founders||'').split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(a=>a[0]);
    $('#polBody').insertAdjacentHTML('afterend',(f.length?`<div class="fnd">${f.map(a=>`<div><i>${esc(a[0][0])}</i><b>${esc(a[0])}</b><span>${esc(a[1]||'')}</span><p>${esc(a[2]||'')}</p></div>`).join('')}</div>`:'')+`<div class="prom"><div><b>Cash on Delivery</b><span>Pay only when it arrives</span></div><div><b>Tracked TCS shipping</b><span>Tracking number by email</span></div><div><b>Real people</b><span>We reply on WhatsApp</span></div></div>`)}
  $('#polContact').innerHTML=`<h3>Contact</h3>${S.whatsapp?`<p>WhatsApp: <a href="https://wa.me/${esc(S.whatsapp)}" target="_blank" rel="noopener" style="text-decoration:underline">+${esc(S.whatsapp)}</a></p>`:''}${S.email?`<p>Email: <a href="mailto:${esc(S.email)}" style="text-decoration:underline">${esc(S.email)}</a></p>`:''}`;
};

page.track=async function(){
  const u=new URLSearchParams(location.search);if(u.get('id'))$('#tId').value=u.get('id');
  const STEPS=[['pending','Order placed'],['confirmed','Confirmed'],['shipped','Shipped via TCS'],['delivered','Delivered']];
  $('#tForm').onsubmit=async e=>{e.preventDefault();const out=$('#tOut'),b=$('#tBtn');out.innerHTML='';b.disabled=true;b.textContent='Looking up…';
    try{const o=await Store.track($('#tId').value.trim(),$('#tPhone').value.trim());
      const idx=STEPS.findIndex(s=>s[0]===o.status);
      out.innerHTML=`<div class="box"><h3>Order ${esc(o.id)}</h3>${o.status==='cancelled'?'<p style="color:#a33;font-weight:600">This order was cancelled.</p>':`<ol class="tl">${STEPS.map((s,i)=>`<li class="${i<=idx?'done':''}"><i></i><span>${s[1]}</span></li>`).join('')}</ol>`}
      ${S.whatsapp&&o.status!=='cancelled'?`<p style="margin-top:16px"><a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/${esc(S.whatsapp)}?text=${encodeURIComponent((o.status==='delivered'?'Return/exchange request for order ':'Cancel request for order ')+o.id+'. Reason: ')}">${o.status==='delivered'?'Request return or exchange':'Request cancellation'}</a></p>`:''}
      ${o.tracking?`<p style="margin-top:16px"><b>TCS tracking number:</b> ${esc(o.tracking)}<br><a href="https://www.tcsexpress.com/" target="_blank" rel="noopener" style="text-decoration:underline">Track on tcsexpress.com ↗</a></p>`:''}
      <div style="margin-top:16px">${o.items.map(i=>`<div class="row"><span>${i.qty} × ${esc(i.name)}</span><span>${money(i.price*i.qty)}</span></div>`).join('')}<div class="row tot"><span>Total</span><span>${money(o.total)}</span></div></div></div>`}
    catch(x){out.innerHTML=`<p class="err">${esc(x.message)}</p>`}
    b.disabled=false;b.textContent='Track order'};
  if(u.get('id'))$('#tPhone').focus();
};
document.addEventListener('DOMContentLoaded',Z.boot);
})();
