/* Zauq extras: progress bar, cursor, transitions, search, quick view, sale banner, tabs, FAQ, testimonials, sticky buy bar */
(function(){
const{$,$$,money,esc,Store,Cart,card,toast}=Z;
const _boot=Z.boot;
Z.boot=async function(){await _boot();try{await global();await local()}catch(e){console.error(e)}};
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;

async function global(){
  const S=await Store.settings(),cats=await Store.categories();
  document.body.insertAdjacentHTML('beforeend','<div class="prog" id="prog"></div><div class="curtain" id="curtain"></div>');
  const pg=$('#prog');addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'},{passive:true});
  /* exit transition */
  const cu=$('#curtain');addEventListener('pageshow',e=>{if(e.persisted)cu.classList.remove('go')});
  /* cursor ring */
  if(fine){document.body.insertAdjacentHTML('beforeend','<div class="cur" id="cur"><span></span></div>');const c=$('#cur'),t=$('span',c);let x=-100,y=-100,cx=x,cy=y;
    addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;c.classList.add('on')});document.addEventListener('mouseleave',()=>c.classList.remove('on'));
    (function f(){cx+=(x-cx)*.18;cy+=(y-cy)*.18;c.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(f)})();
    document.addEventListener('mouseover',e=>{const el=e.target.closest('a,button,.card,.cat-card,[data-wish],.chip,.pill,select,input,textarea');c.classList.toggle('hot',!!el);const lab=e.target.closest('.card,.cat-card')&&!e.target.closest('button,.quick,.heart,.qv');c.classList.toggle('lab',!!lab);t.textContent=lab?(e.target.closest('.cat-card')?'Explore':'View'):''})}
  /* mobile bottom bar */
  const pg0=document.body.dataset.page,ic={home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',shop:'<path d="M4 7h16l-1.500 12a2 2 0 0 1-2 1.700H7.500a2 2 0 0 1-2-1.700z"/><path d="M8 7a4 4 0 0 1 8 0"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',heart:'<path d="M12 20s-7-4.500-9-9.500A5 5 0 0 1 12 6a5 5 0 0 1 9 4.500C19 15.500 12 20 12 20z"/>',cart:'<path d="M3 4h2l2.500 11h11L21 7H6"/><circle cx="9" cy="19.500" r="1.500"/><circle cx="17" cy="19.500" r="1.500"/>'};
  const sv=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round">${ic[k]}</svg>`;
  document.body.insertAdjacentHTML('beforeend',`<nav class="bnav" aria-label="Quick navigation"><a href="index.html" class="${pg0==='home'?'on':''}">${sv('home')}Home</a><a href="shop.html" class="${pg0==='shop'?'on':''}">${sv('shop')}Shop</a><button id="bnS">${sv('search')}Search</button><a href="wishlist.html" class="${pg0==='wishlist'?'on':''}">${sv('heart')}Saved<b id="bnW" hidden></b></a><button id="bnC">${sv('cart')}Cart<b id="bnN" hidden></b></button></nav>`);
  const sync=()=>{const n=Cart.count(),w=Z.Wish.ids.length;$('#bnN').hidden=!n;$('#bnN').textContent=n;$('#bnW').hidden=!w;$('#bnW').textContent=w};sync();document.addEventListener('cart',sync);document.addEventListener('wish',sync);
  $('#bnC').onclick=()=>Z.openCart();
  /* search */
  const btn=document.createElement('button');btn.className='wl-btn';btn.setAttribute('aria-label','Search');btn.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
  const wl=$('.wl-btn');if(wl)wl.parentNode.insertBefore(btn,wl);
  const hn=$('.nav');if(hn)hn.insertAdjacentHTML('beforebegin','<button class="hs-pill" id="hsp" aria-label="Search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>Search products…<kbd>/</kbd></button>');
  document.body.insertAdjacentHTML('beforeend','<div class="srch" id="srch"><div class="srch-in"><button class="srch-x" aria-label="Close">✕</button><input id="sq" placeholder="Search watches…" autocomplete="off"><div id="sr"></div></div></div>');
  const so=$('#srch'),sq=$('#sq'),all=await Store.products();
  const open=()=>{so.classList.add('on');setTimeout(()=>sq.focus(),50)},close=()=>so.classList.remove('on');
  btn.onclick=open;if($('#hsp'))$('#hsp').onclick=open;$('#bnS').onclick=open;$('.srch-x').onclick=close;so.onclick=e=>{if(e.target===so)close()};
  addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();open()}});
  sq.oninput=()=>{const q=sq.value.trim().toLowerCase();if(!q){$('#sr').innerHTML='<p class="srch-h">Popular: '+cats.map(c=>`<a href="shop.html?cat=${esc(c.id)}">${esc(c.name)}</a>`).join(' · ')+'</p>';return}
    const l=all.filter(p=>(p.name+' '+p.desc).toLowerCase().includes(q)).slice(0,6);
    $('#sr').innerHTML=l.length?l.map(p=>`<a class="sr-i" href="product.html?id=${esc(p.id)}"><img src="${esc(p.images[0])}" alt=""><span>${esc(p.name)}</span><b>${money(p.price)}</b></a>`).join('')+`<a class="srch-all" href="shop.html?q=${encodeURIComponent(q)}">See all results →</a>`:'<p class="srch-h">Nothing found. Try another word.</p>'};
  sq.onkeydown=e=>{if(e.key==='Enter'&&sq.value.trim())location.href='shop.html?q='+encodeURIComponent(sq.value.trim())};sq.oninput();
  /* mega menu */
  if(fine){document.body.insertAdjacentHTML('beforeend','<div class="mega" id="mega"></div>');const mg=$('#mega');let mt;
    $$('.nav a').forEach((a,i)=>{const c=cats[i];if(!c)return;a.addEventListener('mouseenter',()=>{clearTimeout(mt);const l=all.filter(p=>p.category===c.id).slice(0,4);
      mg.innerHTML=`<div class="mg-in"><div class="mg-l"><h4>${esc(c.name)}</h4><p>${esc(c.tagline)}</p><a class="btn" href="shop.html?cat=${esc(c.id)}">Shop all</a></div><div class="mg-g">${l.map(p=>`<a href="product.html?id=${esc(p.id)}"><img src="${esc(p.images[0])}" alt=""><span>${esc(p.name)}</span><b>${money(p.price)}</b></a>`).join('')}</div></div>`;
      mg.style.top=$('#hdr').getBoundingClientRect().bottom+'px';mg.classList.add('on')});a.addEventListener('mouseleave',()=>mt=setTimeout(()=>mg.classList.remove('on'),160))});
    mg.onmouseenter=()=>clearTimeout(mt);mg.onmouseleave=()=>mg.classList.remove('on');addEventListener('scroll',()=>mg.classList.remove('on'),{passive:true})}
  /* quick view */
  document.addEventListener('click',async e=>{const b=e.target.closest('[data-qv]');if(!b)return;e.preventDefault();e.stopPropagation();
    const p=await Store.product(b.dataset.qv);if(!p)return;const opt={};(p.options||[]).forEach(o=>opt[o.name]=o.values[0]);const out=(p.stock|0)<1;
    const m=document.createElement('div');m.className='qvm';m.innerHTML=`<div class="qvb"><button class="qvx" aria-label="Close">✕</button><img src="${esc(p.images[0])}" alt=""><div><h3>${esc(p.name)}</h3><div class="price">${money(p.price)}${p.oldPrice>p.price?`<s>${money(p.oldPrice)}</s>`:''}</div><p class="desc" style="margin:12px 0">${esc(p.desc).slice(0,160)}</p>${(p.options||[]).map(o=>`<div class="opt"><h5>${esc(o.name)}</h5><div class="chips" data-o="${esc(o.name)}">${o.values.map((v,i)=>`<button class="chip ${i?'':'on'}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div></div>`).join('')}<button class="btn block" id="qva" ${out?'disabled':''}>${out?'Sold out':'Add to cart'}</button><a class="btn ghost block" style="margin-top:10px" href="product.html?id=${esc(p.id)}">Full details</a></div></div>`;
    document.body.appendChild(m);requestAnimationFrame(()=>m.classList.add('on'));const cl=()=>{m.classList.remove('on');setTimeout(()=>m.remove(),300)};
    m.onclick=ev=>{if(ev.target===m||ev.target.closest('.qvx'))cl();const c=ev.target.closest('.chip');if(c){const g=c.parentNode;$$('.chip',g).forEach(x=>x.classList.remove('on'));c.classList.add('on');opt[g.dataset.o]=c.dataset.v}};
    $('#qva',m).onclick=()=>{Cart.add(p.id,1,opt);cl();toast('Added to cart');Z.openCart()}});
  /* cart drawer: free-delivery nudge */
  if(S.shipping.freeOver>0){const mo=new MutationObserver(async()=>{const f=$('#drf');if(!f||f.querySelector('.fd')||!f.innerHTML)return;const t=await Cart.totals(null),left=S.shipping.freeOver-t.subtotal;
    f.insertAdjacentHTML('afterbegin',`<div class="fd"><p>${left>0?'Add <b>'+money(left)+'</b> more for free delivery':'You have unlocked <b>free delivery</b>'}</p><div class="fdb"><i style="width:${Math.min(100,t.subtotal/S.shipping.freeOver*100)}%"></i></div></div>`)});mo.observe($('#drf'),{childList:true})}
}

const wd=n=>{const d=new Date();let k=0;while(k<n){d.setDate(d.getDate()+1);if(d.getDay()!==0)k++}return d.toLocaleDateString('en-PK',{weekday:'short',day:'numeric',month:'short'})};

async function local(){
  const pg=document.body.dataset.page,S=await Store.settings();
  if(pg==='home')await home(S);
  if(pg==='product')await product(S);
  if(pg==='checkout')steps();
  Z.FX.refresh();
}

async function home(S){
  const cats=await Store.categories(),prods=await Store.products(),cm=Object.fromEntries(cats.map(c=>[c.id,c.name]));
  const wc=prods.map(p=>Object.assign({},p,{catName:cm[p.category]||''}));
  /* trust strip */
  $('.marquee').insertAdjacentHTML('afterend',`<section class="trust"><div class="wrap">${[['🚚','Nationwide delivery','Via TCS, to your door'],['💵','Cash on Delivery','Pay when it arrives'],['🔒','Secure ordering','Online transfer, verified by us'],['💬','Real support','Reply on WhatsApp']].map((t,i)=>`<div data-reveal style="--d:${i*80}ms"><i>${t[0]}</i><b>${t[1]}</b><span>${t[2]}</span></div>`).join('')}</div></section>`);
  /* sale banner */
  const sale=S.sale||{},end=sale.endsAt?new Date(sale.endsAt).getTime():0;
  if(sale.text&&end>Date.now()){$('#collections').insertAdjacentHTML('beforebegin',`<section class="salebar"><div class="wrap"><div><div class="eyebrow">Limited time</div><h2 class="serif">${esc(sale.text)}</h2></div><div class="cd" id="cd"></div><a class="btn light" href="shop.html">Shop the sale</a></div></section>`);
    const tick=()=>{let s=Math.max(0,Math.floor((end-Date.now())/1000));const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),c=s%60;$('#cd').innerHTML=[['Days',d],['Hrs',h],['Min',m],['Sec',c]].map(x=>`<div><b>${String(x[1]).padStart(2,'0')}</b><span>${x[0]}</span></div>`).join('')};tick();setInterval(tick,1000)}
  /* drop + channel */
  const dr=S.drop||{},dEnd=dr.endsAt?new Date(dr.endsAt).getTime():0,pct=S.channelPct||10;
  if(dr.name){const dp=wc.filter(p=>p.drop===dr.name).slice(0,4);$('.trust').insertAdjacentHTML('afterend',`<section class="dropsec"><div class="wrap"><div class="eyebrow" data-reveal>Now live</div><h2 class="serif" data-reveal>${esc(dr.name)}</h2><p data-reveal>${esc(dr.text||'Limited stock. Once it is gone, it is gone.')}</p>${dEnd>Date.now()?'<div class="cd" id="dcd"></div>':''}${dp.length?`<div class="grid" style="margin-top:28px">${dp.map(card).join('')}</div>`:''}</div></section>`);
    if(dEnd>Date.now()){const tk=()=>{let s=Math.max(0,Math.floor((dEnd-Date.now())/1000));const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),c=s%60;$('#dcd').innerHTML=[['Days',d],['Hrs',h],['Min',m],['Sec',c]].map(x=>`<div><b>${String(x[1]).padStart(2,'0')}</b><span>${x[0]}</span></div>`).join('')};tk();setInterval(tk,1000)}}
  if(S.channelUrl)$('.trust').insertAdjacentHTML('afterend',`<section class="chband"><div class="wrap"><div><b>${pct}% off every order</b><span>Join the Zauq WhatsApp channel. Get early drop alerts and your member code.</span></div><a class="btn" target="_blank" rel="noopener" href="${esc(S.channelUrl)}">Join the channel</a></div></section>`);
  /* new arrivals / on sale tabs */
  const news=wc.slice().sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)).slice(0,8),onsale=wc.filter(p=>p.oldPrice>p.price).slice(0,8),best=wc.filter(p=>p.featured).slice(0,8);
  const T=[['New arrivals',news],['Best sellers',best.length?best:news],['On sale',onsale]].filter(t=>t[1].length);
  $('.trust').insertAdjacentHTML('afterend',`<section class="sec" style="padding:70px 0 40px"><div class="wrap"><div class="sec-head"><h2 data-reveal>Trending now</h2><div class="pills" id="tabs">${T.map((t,i)=>`<button class="pill ${i?'':'on'}" data-i="${i}">${t[0]}</button>`).join('')}</div></div><div class="grid" id="tabGrid"></div></div></section>`);
  const show=i=>{if(!T[i])return;$$('#tabs .pill').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));$('#tabGrid').innerHTML=T[i][1].map(card).join('');Z.FX.refresh()};$('#tabs').onclick=e=>{const b=e.target.closest('.pill');if(b)show(+b.dataset.i)};show(0);
  /* shop by budget */
  $('.sec.dark').insertAdjacentHTML('beforebegin',`<section class="sec" style="padding-top:20px;padding-bottom:40px"><div class="wrap"><div class="sec-head"><h2 data-reveal>Shop by budget</h2><p data-reveal>Know what you want to spend? Start there.</p></div><div class="bud">${[['Under','2,000','shop.html?max=2000'],['Under','5,000','shop.html?max=5000'],['Under','10,000','shop.html?max=10000'],['Premium','10,000+','shop.html?min=10000']].map((b,i)=>`<a href="${b[2]}" data-reveal style="--d:${i*80}ms"><span>${b[0]}</span><b>Rs. ${b[1]}</b><i>→</i></a>`).join('')}</div></div></section>`);
  /* brand story */
  const fi=prods.filter(p=>p.images&&p.images[0]).slice(0,3);
  $('.sec.dark').insertAdjacentHTML('beforebegin',`<section class="story"><div class="wrap story-g"><div class="story-t"><div class="eyebrow" data-reveal>Our name</div><h2 class="serif" data-reveal><span style="font-family:'Aref Ruqaa',serif;font-weight:400;color:var(--green)">ذوق</span><br>Zauq <em>(n.)</em></h2><p data-reveal>An Urdu word for taste — the quiet sense of knowing what is right, and wearing it without noise.</p><p data-reveal>That is how we choose every piece: fewer things, picked with care, delivered to your door.</p><a class="btn ghost" href="policy.html?p=about" data-reveal>Read our story</a></div><div class="story-i">${fi.map((p,i)=>`<img src="${esc(p.images[0])}" alt="" loading="lazy" data-reveal style="--d:${i*120}ms">`).join('')}</div></div></section>`);
  /* customer proof */
  const pr=(S.proofs||[]).slice(0,12);
  if(pr.length)$('.cta-band').insertAdjacentHTML('beforebegin',`<section class="sec" style="padding:60px 0 20px"><div class="wrap"><div class="sec-head"><h2 data-reveal>Our customers</h2><p data-reveal>Real messages from real orders.</p></div><div class="proofs">${pr.map(u=>`<img src="${esc(u)}" alt="Customer review" loading="lazy">`).join('')}</div></div></section>`);
  /* testimonials, FAQ, help */
  const revs=[];prods.forEach(p=>(p.reviews||[]).forEach(r=>{if(r.rating>=4&&r.text)revs.push(Object.assign({},r,{product:p.name}))}));
  const faq=String(S.faq||'').split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(a=>a[0]&&a[1]);
  $('.cta-band').insertAdjacentHTML('beforebegin',
   (revs.length?`<section class="sec" style="background:var(--paper)"><div class="wrap"><div class="sec-head"><h2 data-reveal>Kind words</h2></div><div class="tst">${revs.slice(0,8).map(r=>`<div class="tc" data-reveal><div class="stars"><span>${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span></div><p>“${esc(r.text)}”</p><b>${esc(r.name)}</b><small>on ${esc(r.product)}</small></div>`).join('')}</div></div></section>`:'')+
   (faq.length?`<section class="sec"><div class="wrap faq-g"><div><div class="eyebrow" data-reveal>Good to know</div><h2 class="serif" style="font-size:clamp(44px,6vw,90px);margin-top:8px" data-reveal>Questions,<br><em style="color:var(--green)">answered.</em></h2></div><div class="faq">${faq.map(a=>`<details data-reveal><summary>${esc(a[0])}</summary><p>${esc(a.slice(1).join(' | '))}</p></details>`).join('')}</div></div></section>`:'')+
   `<section class="help"><div class="wrap"><h2 class="serif" data-reveal>Not sure what to pick?</h2><p data-reveal>Tell us who it’s for and your budget — we’ll suggest the right piece.</p><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:24px">${S.whatsapp?`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${esc(S.whatsapp)}?text=${encodeURIComponent('Hi, I need help choosing a piece.')}">Chat on WhatsApp</a>`:''}${S.instagram?`<a class="btn ghost" target="_blank" rel="noopener" href="https://instagram.com/${esc(S.instagram.replace('@',''))}">Follow on Instagram</a>`:''}</div></div></section>`);
}

function steps(){const h=$('.co h1');if(h)h.insertAdjacentHTML('afterend','<ol class="stp"><li class="d">Cart</li><li class="d">Details</li><li class="n">Payment</li><li>Confirmation</li></ol>')}
async function product(S){
  try{const pid=new URLSearchParams(location.search).get('id'),me=await Store.product(pid),all=await Store.products(),cats=await Store.categories(),cm=Object.fromEntries(cats.map(c=>[c.id,c.name]));
    if(me&&!me.hidden){
      $('.pd').classList.add('has-c');$('.pd').insertAdjacentHTML('beforebegin',`<div class="crumbs wrap pc"><a href="index.html">Home</a> <i>/</i> <a href="shop.html?cat=${esc(me.category)}">${esc(cm[me.category]||'Shop')}</a> <i>/</i> <span>${esc(me.name)}</span></div>`);
      const spec=(me.specs||[]).concat([['Category',cm[me.category]||''],me.sku?['SKU',me.sku]:null,['Weight',(me.weight||.5)+' kg']].filter(Boolean)),rv=(me.reviews||[]).filter(r=>r.text),st=n=>'★'.repeat(Math.round(n))+'☆'.repeat(5-Math.round(n));
      $('.pd').insertAdjacentHTML('afterend',`<section class="tabs-s wrap"><div class="tabs"><button class="on" data-t="d">Description</button><button data-t="s">Details</button><button data-t="r">Reviews (${rv.length})</button><button data-t="p">Delivery &amp; returns</button></div>
      <div class="tp on" id="t-d"><p class="pol">${esc(me.desc)}</p></div><div class="tp" id="t-s"><table class="spec">${spec.map(x=>`<tr><th>${esc(x[0])}</th><td>${esc(x[1])}</td></tr>`).join('')}</table></div>
      <div class="tp" id="t-r">${rv.length?rv.map(r=>`<div class="rev"><div class="stars"><span>${st(r.rating)}</span> <b>${esc(r.name)}</b></div><p>${esc(r.text)}</p></div>`).join(''):'<p style="color:var(--muted)">No reviews yet. Bought this piece? Message us on WhatsApp and we will add your review.</p>'}</div>
      <div class="tp" id="t-p"><h4>Delivery</h4><p class="pol">${esc(S.policies.delivery)}</p><h4 style="margin-top:20px">Returns &amp; exchange</h4><p class="pol">${esc(S.policies.returns)}</p></div></section>`);
      $$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));$$('.tp').forEach(x=>x.classList.toggle('on',x.id==='t-'+b.dataset.t))});
      const old=$('.reviews');if(old)old.remove();
      const o=all.filter(p=>p.category!==me.category&&(p.stock|0)>0).slice(0,2);
      if(o.length&&(me.stock|0)>0){const items=[me].concat(o),tot=items.reduce((a,p)=>a+p.price,0);
        $('.tabs-s').insertAdjacentHTML('afterend',`<section class="fbt wrap"><h2 class="serif">Frequently bought together</h2><div class="fbt-r">${items.map((p,i)=>`${i?'<i>+</i>':''}<a href="product.html?id=${esc(p.id)}" class="fbt-i"><img src="${esc(p.images[0])}" alt=""><span>${esc(p.name)}</span><b>${money(p.price)}</b></a>`).join('')}<div class="fbt-t"><small>Total for ${items.length}</small><b>${money(tot)}</b><button class="btn" id="fbtAdd">Add all ${items.length} to cart</button></div></div></section>`);
        $('#fbtAdd').onclick=()=>{items.forEach(p=>{const opt={};(p.options||[]).forEach(x=>opt[x.name]=x.values[0]);Cart.add(p.id,1,opt)});toast('All items added to cart');Z.openCart()}}
    }}catch(e){console.error(e)}
  const info=$('.pd-info');if(!info||!$('#add'))return;
  const out=$('#add').disabled;
  const anchor=$('.stock');
  if(anchor&&!out)anchor.insertAdjacentHTML('afterend',`<div class="eta">📦 Order today — arrives <b>${wd(2)}</b> to <b>${wd(5)}</b></div>`);
  $('.notes').insertAdjacentHTML('beforebegin',`<div class="badges"><span>✔ Cash on Delivery</span><span>✔ Tracked TCS shipping</span><span>✔ Secure checkout</span></div>`);
  const name=$('.pd-info h1').textContent,url=location.href;
  $('.notes').insertAdjacentHTML('beforeend',`<div><b>Share</b><a style="text-decoration:underline" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(name+' — '+url)}">Send on WhatsApp</a></div>`);
  /* sticky buy bar */
  const price=$('.price').firstChild.textContent;
  document.body.insertAdjacentHTML('beforeend',`<div class="sbar" id="sbar"><div><b>${esc(name)}</b><span>${esc(price)}</span></div><button class="btn" ${out?'disabled':''}>${out?'Sold out':'Add to cart'}</button></div>`);
  $('#sbar .btn').onclick=()=>$('#add').click();
  new IntersectionObserver(es=>$('#sbar').classList.toggle('on',!es[0].isIntersecting&&es[0].boundingClientRect.top<0),{threshold:0}).observe($('#add'));
}

Z.page.cart=async function(){
  const draw=async()=>{const t=await Cart.totals(null),w=$('#cartWrap');
    if(!t.lines.length){w.innerHTML='<div class="empty" style="grid-column:1/-1"><h3>Your cart is empty</h3><p>Pick something you love.</p><a class="btn" href="shop.html" style="margin-top:16px">Start shopping</a></div>';return}
    w.innerHTML=`<div class="box" style="padding:8px 24px">${t.lines.map(l=>`<div class="cl"><a href="product.html?id=${esc(l.p.id)}"><img src="${esc(l.p.images[0])}" alt=""></a><div><h4>${esc(l.p.name)}</h4><small>${Object.entries(l.opt).map(e=>esc(e[0])+': '+esc(e[1])).join(' · ')}</small><div class="qty"><button data-q="${esc(l.key)}" data-d="-1">−</button><span>${l.qty}</span><button data-q="${esc(l.key)}" data-d="1">+</button></div></div><div class="cl-p"><b>${money(l.p.price*l.qty)}</b><small>${money(l.p.price)} each</small><button class="rm" data-rm="${esc(l.key)}">Remove</button></div></div>`).join('')}</div>
    <aside class="sum"><div class="box"><h3>Order summary</h3><div class="row"><span>Subtotal</span><b>${money(t.subtotal)}</b></div><p style="font-size:13px;color:var(--muted);margin-top:6px">Delivery charges and discount codes are applied at checkout.</p><a class="btn block" href="checkout.html" style="margin-top:16px">Proceed to checkout</a><a class="btn ghost block" href="shop.html" style="margin-top:10px">Continue shopping</a><p class="foot-p2">Cash on Delivery · SadaPay · Bank transfer</p></div></aside>`;
    $$('[data-q]',w).forEach(x=>x.onclick=()=>{const it=Cart.items.find(i=>i.key===x.dataset.q);Cart.set(x.dataset.q,it.qty+Number(x.dataset.d))});$$('[data-rm]',w).forEach(x=>x.onclick=()=>Cart.remove(x.dataset.rm))};
  await draw();document.addEventListener('cart',draw);
};
})();

/* smooth page-to-page transitions + image fade-in (mobile feel) */
(function(){
  const d=document;
  d.addEventListener('load',e=>{const t=e.target;if(t&&t.tagName==='IMG')t.classList.add('ld')},true);
  const mark=n=>{if(n.nodeType===1){(n.tagName==='IMG'?[n]:[...n.querySelectorAll('img')]).forEach(i=>{if(i.complete&&i.naturalWidth)i.classList.add('ld')})}};
  new MutationObserver(m=>m.forEach(r=>r.addedNodes.forEach(mark))).observe(d.documentElement,{childList:true,subtree:true});
  setTimeout(()=>d.querySelectorAll('img').forEach(i=>i.classList.add('ld')),4000);
  const VT=('CSSViewTransitionRule' in window);
  d.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest&&e.target.closest('a[href]');
    if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
    if(e.target.closest('[data-qv],[data-wish],[data-add]'))return;
    const u=new URL(a.href,location.href);
    if(u.origin!==location.origin||(u.pathname===location.pathname&&u.search===location.search)||/^(mailto|tel|javascript)/.test(a.getAttribute('href')))return;
    /* tapped product photo becomes the product page photo (shared-element morph) */
    const im=a.matches('.card')?a.querySelector('.im'):null;
    d.querySelectorAll('.vt-src').forEach(x=>{x.style.viewTransitionName='';x.classList.remove('vt-src')});
    if(im){im.style.viewTransitionName='pimg';im.classList.add('vt-src')}
    if(VT&&im)return;
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    e.preventDefault();Z.go(u.href);
  });
  /* green curtain wipe between pages (shows the loader on the next page as a continuation) */
  Z.go=function(url){
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){location.href=url;return}
    window.__curtain=true;try{sessionStorage.setItem('zq_cur','1')}catch(e){}
    const cu=d.getElementById('curtain');if(cu){cu.classList.add('go');cu.innerHTML='<span>Zauq</span>'}
    setTimeout(()=>{location.href=url},470);
  };
  addEventListener('pageswap',e=>{if(e.viewTransition&&window.__curtain){const v=e.viewTransition;['ready','finished','updateCallbackDone'].forEach(k=>v[k]&&v[k].catch&&v[k].catch(()=>{}));v.skipTransition()}});
  addEventListener('pagereveal',e=>{try{if(e.viewTransition&&sessionStorage.getItem('zq_cur')){const v=e.viewTransition;['ready','finished','updateCallbackDone'].forEach(k=>v[k]&&v[k].catch&&v[k].catch(()=>{}));v.skipTransition()}}catch(x){}});
  addEventListener('pageshow',e=>{if(e.persisted){window.__curtain=false;const cu=d.getElementById('curtain');if(cu)cu.classList.remove('go')}});
  addEventListener('pageshow',e=>{d.body.classList.remove('leaving');d.querySelectorAll('.vt-src').forEach(x=>{x.style.viewTransitionName='';x.classList.remove('vt-src')})});
  /* add-to-cart: flying dot, badge bounce, haptic */
  Z.flyToCart=function(from){
    try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
    const tgt=[...d.querySelectorAll('#bnC,#cartBtn')].find(x=>x.offsetParent!==null);if(!from||!tgt)return;
    const a=from.getBoundingClientRect(),b=tgt.getBoundingClientRect();
    const dot=d.createElement('i');dot.className='flydot';dot.style.left=(a.left+a.width/2-11)+'px';dot.style.top=(a.top+a.height/2-11)+'px';d.body.appendChild(dot);
    const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
    const an=dot.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx*.55}px,${dy-90}px) scale(.8)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.25)`,opacity:.4}],{duration:650,easing:'cubic-bezier(.5,0,.3,1)'});
    an.onfinish=()=>{dot.remove();tgt.classList.remove('bump');void tgt.offsetWidth;tgt.classList.add('bump');const n=d.querySelector('#cartN');if(n){n.classList.remove('bump');void n.offsetWidth;n.classList.add('bump')}};
  };
})();

/* focus-zoom: pointer / finger over a watch zooms it, the rest recede */
(function(){
  const boxes=()=>['hsTrack','shopGrid'].map(i=>document.getElementById(i)).filter(Boolean);
  const setAct=(box,card)=>{
    box.querySelectorAll('.card.act').forEach(c=>c!==card&&c.classList.remove('act'));
    if(card){card.classList.add('act');box.classList.add('has-act')}else box.classList.remove('has-act');
  };
  const init=box=>{
    if(box.dataset.fx)return;box.dataset.fx='1';box.classList.add('fx');
    let t;
    box.addEventListener('mouseover',e=>{if(!matchMedia('(hover:hover)').matches)return;const c=e.target.closest('.card');if(c&&box.contains(c))setAct(box,c)});
    box.addEventListener('mouseleave',()=>setAct(box,null));
    const touch=e=>{const p=e.touches[0];if(!p)return;const el=document.elementFromPoint(p.clientX,p.clientY),c=el&&el.closest('.card');if(c&&box.contains(c)){clearTimeout(t);setAct(box,c)}};
    box.addEventListener('touchstart',touch,{passive:true});
    box.addEventListener('touchmove',touch,{passive:true});
    box.addEventListener('touchend',()=>{clearTimeout(t);t=setTimeout(()=>{if(box.id!=='hsTrack')setAct(box,null)},1400)},{passive:true});
    if(box.id==='hsTrack'){
      const mid=()=>{if(!matchMedia('(max-width:800px)').matches)return;const r=box.getBoundingClientRect(),cx=r.left+r.width/2;let best=null,bd=1e9;
        box.querySelectorAll('.card').forEach(c=>{const b=c.getBoundingClientRect(),d=Math.abs(b.left+b.width/2-cx);if(d<bd){bd=d;best=c}});if(best)setAct(box,best)};
      let raf;box.addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(mid)},{passive:true});
      setTimeout(mid,900);
    }
  };
  const go=()=>boxes().forEach(init);
  document.addEventListener('DOMContentLoaded',go);window.addEventListener('load',go);setTimeout(go,1200);
})();
