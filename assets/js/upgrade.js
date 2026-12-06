/* NEXORA premium experience layer — progressive enhancement for the static concept storefront. */
(() => {
  "use strict";
  const products = window.NEXORA_PRODUCTS || {
    "nexora-one":{name:"NEXORA One",category:"mobile",price:899,image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=85",description:"Flagship smartphone concept"},
    "sonic-air":{name:"Sonic Air",category:"audio",price:179,image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85",description:"Wireless audio concept"},
    "orbit-watch":{name:"Orbit Watch",category:"wearables",price:249,image:"https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=900&q=85",description:"Smartwatch concept"},
    "studio-max":{name:"Studio Max",category:"audio",price:329,image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",description:"Over-ear audio concept"},
    "halo-speaker":{name:"Halo Speaker",category:"home",price:199,image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",description:"Connected speaker concept"},
    "motion-band":{name:"Motion Band",category:"wearables",price:89,image:"https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=900&q=85",description:"Activity tracker concept"}
  };
  const money = n => "$" + Number(n).toLocaleString("en-US");
  const read = key => { try { const v=JSON.parse(localStorage.getItem(key)||"[]"); return Array.isArray(v)?v:[]; } catch { return []; } };
  const write = (key,value) => { try { localStorage.setItem(key,JSON.stringify(value)); } catch {} };
  let wishlist = read("nexora-wishlist").filter(id=>products[id]);
  let compare = read("nexora-compare").filter((id,i,a)=>products[id]&&a.indexOf(id)===i).slice(0,3);
  write("nexora-wishlist",wishlist); write("nexora-compare",compare);
  const page = document.body.dataset.page || "";
  const style = document.createElement("link"); style.rel="stylesheet"; style.href="assets/css/premium.css"; document.head.appendChild(style);
  const nav = document.querySelector(".main-nav");
  if(nav && !nav.querySelector('[data-premium-nav]')) nav.insertAdjacentHTML("beforeend",'<a href="innovation.html" data-premium-nav>Innovation</a><a href="support.html" data-premium-nav>Support</a>');
  const actions = document.querySelector(".nav-actions");
  if(actions && !actions.querySelector(".wishlist-link")) actions.insertAdjacentHTML("afterbegin",'<a class="wishlist-link" href="wishlist.html" aria-label="Wishlist">SAVED <span class="wishlist-count">0</span></a>');
  const footer = document.querySelector(".site-footer .footer-main");
  if(footer && !footer.querySelector(".footer-column-legal")) footer.insertAdjacentHTML("beforeend",'<div class="footer-column footer-column-legal"><span>INFORMATION</span><a href="innovation.html">Innovation</a><a href="support.html">Support centre</a><a href="faq.html">FAQs</a><a href="shipping-returns.html">Shipping & returns</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a></div>');
  document.querySelectorAll(".main-nav a").forEach(a=>{if(a.getAttribute("href")===location.pathname.split("/").pop())a.classList.add("active");});
  function notify(message){let el=document.querySelector(".toast");if(!el){el=document.createElement("div");el.className="toast";el.setAttribute("role","status");el.setAttribute("aria-live","polite");document.body.appendChild(el);}el.textContent=message;el.classList.add("toast-show");clearTimeout(notify.timer);notify.timer=setTimeout(()=>el.classList.remove("toast-show"),2400);}
  function counts(){document.querySelectorAll(".wishlist-count").forEach(el=>el.textContent=wishlist.length);}
  function card(id){const p=products[id];return '<article class="product-card premium-product-card"><a class="product-image" href="product.html?id='+encodeURIComponent(id)+'"><img loading="lazy" src="'+p.image+'" alt="'+p.name+' concept product"><span class="quick-view">Explore product ↗</span></a><div class="product-info"><div><h3><a href="product.html?id='+encodeURIComponent(id)+'">'+p.name+'</a></h3><p>'+p.description+'</p></div><strong>'+money(p.price)+'</strong></div><div class="product-utility"><button type="button" data-save="'+id+'" aria-pressed="'+wishlist.includes(id)+'">'+(wishlist.includes(id)?"Saved ✓":"Save ♡")+'</button><button type="button" data-compare="'+id+'" aria-pressed="'+compare.includes(id)+'">'+(compare.includes(id)?"Comparing ✓":"Compare +")+'</button></div><small class="concept-label">CONCEPT PRODUCT · ILLUSTRATIVE PRICE</small></article>';}
  function decorateCards(root=document){root.querySelectorAll(".product-card").forEach(el=>{if(el.querySelector(".product-utility"))return;const link=el.querySelector('a[href*="product.html"]');const id=link?.getAttribute("href")?.split("id=")[1]?.split("&")[0];if(id&&products[id])el.insertAdjacentHTML("beforeend",'<div class="product-utility"><button type="button" data-save="'+id+'" aria-pressed="'+wishlist.includes(id)+'">'+(wishlist.includes(id)?"Saved ✓":"Save ♡")+'</button><button type="button" data-compare="'+id+'" aria-pressed="'+compare.includes(id)+'">'+(compare.includes(id)?"Comparing ✓":"Compare +")+'</button></div><small class="concept-label">CONCEPT PRODUCT · ILLUSTRATIVE PRICE</small>');});}
  decorateCards(); counts();
  document.addEventListener("click",e=>{
    const save=e.target.closest("[data-save]"); if(save){const id=save.dataset.save;if(wishlist.includes(id))wishlist=wishlist.filter(x=>x!==id);else wishlist.push(id);write("nexora-wishlist",wishlist);counts();decorateCards();renderUtility();notify(wishlist.includes(id)?"Added to saved items.":"Removed from saved items.");}
    const cmp=e.target.closest("[data-compare]"); if(cmp){const id=cmp.dataset.compare;if(compare.includes(id))compare=compare.filter(x=>x!==id);else if(compare.length<3)compare.push(id);else{notify("Compare up to three concepts at a time.");return;}write("nexora-compare",compare);decorateCards();renderUtility();notify(compare.includes(id)?"Added to comparison.":"Removed from comparison.");}
  });
  function renderUtility(){
    if(page==="wishlist"){const root=document.querySelector("#utility-products");if(root)root.innerHTML=wishlist.length?wishlist.map(card).join(""):'<p class="empty-state">Your saved list is empty. Explore the collection to save a concept.</p>'; }
    if(page==="compare"){const root=document.querySelector("#comparison-content");if(root){root.innerHTML=compare.length?'<div class="comparison-grid">'+compare.map(id=>{const p=products[id];return '<article><img src="'+p.image+'" alt="'+p.name+' concept product"><p class="eyebrow">'+p.category.toUpperCase()+'</p><h2>'+p.name+'</h2><strong>'+money(p.price)+'</strong><p>'+p.description+'</p><small>Concept information only. Verified technical specifications are not available.</small><button type="button" data-compare="'+id+'">Remove</button></article>';}).join("")+'</div><p class="concept-label">Comparison is limited to category and illustrative price; no technical performance claims are made.</p>':'<p class="empty-state">Choose up to three products from the collection to compare them here.</p>';}}
    if(page==="cart"){const root=document.querySelector("#cart-content");if(root){let bag=read("nexora-bag").filter(x=>products[x.id]&&Number.isInteger(x.qty)&&x.qty>0);const total=bag.reduce((s,x)=>s+products[x.id].price*x.qty,0);root.innerHTML=bag.length?bag.map(x=>'<article class="cart-page-item"><img src="'+products[x.id].image+'" alt=""><div><h3>'+products[x.id].name+'</h3><p>'+String(x.finish||"Standard").replace(/[<>]/g,"")+' · Qty '+x.qty+'</p><strong>'+money(products[x.id].price*x.qty)+'</strong></div><button type="button" data-cart-remove="'+x.id+'" data-finish="'+String(x.finish||"Standard").replace(/["<>]/g,"")+'">Remove</button></article>').join("")+'<div class="cart-page-total"><span>Illustrative subtotal</span><strong>'+money(total)+'</strong></div><p class="concept-label">Demo bag only. No checkout, payment or order submission is available.</p>':'<p class="empty-state">Your bag is empty. Discover the collection to get started.</p>';}}
  }
  document.addEventListener("click",e=>{const rm=e.target.closest("[data-cart-remove]");if(!rm)return;let bag=read("nexora-bag").filter(x=>!(x.id===rm.dataset.cartRemove&&(x.finish||"Standard")===rm.dataset.finish));write("nexora-bag",bag);renderUtility();});
  renderUtility();
  if(page==="category"){
    const key=new URLSearchParams(location.search).get("category")||"mobile";
    const names={mobile:"Mobile",audio:"Audio",wearables:"Wearables",home:"Home technology"};
    const ids=Object.keys(products).filter(id=>products[id].category===key);
    const title=document.querySelector("#category-title");if(title)title.textContent=names[key]||"Collection";
    const root=document.querySelector("#category-products");if(root)root.innerHTML=ids.length?ids.map(card).join(""):'<p class="empty-state">No concepts are listed in this category yet.</p>';
    document.title=(names[key]||"Collection")+" — NEXORA";
  }
  if(page==="innovation"){
    const root=document.querySelector("#innovation-content");if(root)root.innerHTML='<div class="editorial-grid"><article><span>01 / HUMAN-CENTRED</span><h2>Technology should feel intuitive.</h2><p>We explore interfaces and objects that reduce friction rather than add complexity.</p></article><article><span>02 / MATERIAL & FORM</span><h2>Every detail earns its place.</h2><p>Our concept direction pairs calm geometry with considered materials and clear visual hierarchy.</p></article><article><span>03 / CONNECTED EXPERIENCES</span><h2>One coherent ecosystem.</h2><p>Products are imagined as part of a consistent experience. Compatibility is not claimed or verified.</p></article></div>';
  }
  document.querySelectorAll(".faq-list details").forEach(d=>d.addEventListener("toggle",()=>{if(d.open)document.querySelectorAll(".faq-list details").forEach(other=>{if(other!==d)other.open=false;});}));
  document.querySelectorAll(".newsletter-form").forEach(form=>form.addEventListener("submit",e=>{e.preventDefault();const m=form.querySelector(".form-message");if(m)m.textContent="Demo only — no email address has been submitted or stored.";form.reset();}));
  document.querySelector("#contact-form")?.addEventListener("submit",e=>{e.preventDefault();const m=document.querySelector("#contact-message");if(m)m.textContent="Demo only — your message has not been sent or stored.";});
  document.querySelector(".menu-toggle")?.addEventListener("click",()=>{const b=document.querySelector(".menu-toggle");if(b?.getAttribute("aria-expanded")==="true")b.setAttribute("aria-label","Close navigation");else b?.setAttribute("aria-label","Open navigation");});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){document.querySelector(".main-nav")?.classList.remove("nav-open");document.body.classList.remove("menu-open");document.querySelector(".menu-toggle")?.setAttribute("aria-expanded","false");}});
})();