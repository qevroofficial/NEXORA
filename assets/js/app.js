const NEXORA_PRODUCTS = {
  "nexora-one": { name:"NEXORA One", category:"FLAGSHIP SMARTPHONE", price:899, image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1200&q=88", description:"A flagship experience shaped around clarity, speed and considered design.", overview:"NEXORA One brings a refined display, confident performance and a considered camera experience into a beautifully balanced form." },
  "sonic-air": { name:"Sonic Air", category:"WIRELESS AUDIO", price:179, image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=1200&q=88", description:"Your sound, without the extra noise. A lighter way to listen.", overview:"Sonic Air is imagined for clear everyday listening, effortless pairing and a comfortable fit that moves with you." },
  "orbit-watch": { name:"Orbit Watch", category:"CONNECTED WEARABLE", price:249, image:"https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=1200&q=88", description:"A clearer view of your day, right there when you need it.", overview:"Orbit Watch brings everyday insights, thoughtful notifications and a clean interface into one understated wearable." },
  "studio-max": { name:"Studio Max", category:"OVER-EAR AUDIO", price:329, image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=88", description:"A more immersive listening space, wherever you find yourself.", overview:"Studio Max is a concept in focused listening, with considered comfort and a confident, minimal silhouette." },
  "halo-speaker": { name:"Halo Speaker", category:"CONNECTED HOME", price:199, image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1200&q=88", description:"Room-filling sound in a form that feels right at home.", overview:"Halo Speaker brings music and everyday audio into your space with a simple, considered connected experience." },
  "motion-band": { name:"Motion Band", category:"ACTIVITY TRACKER", price:89, image:"https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=1200&q=88", description:"A little more awareness for the rhythm of your everyday.", overview:"Motion Band is imagined as a lightweight companion for everyday movement, simple activity insights and comfortable all-day wear." }
};

const header = `
<header class="site-header"><div class="container nav-wrap"><a class="brand-lockup" href="index.html" aria-label="NEXORA home"><span class="brand-symbol">N<span>.</span></span><span class="brand-name">NEXORA<small>TECHNOLOGY, REFINED.</small></span></a><button class="menu-toggle" aria-label="Open navigation" aria-expanded="false"><span></span><span></span></button><nav class="main-nav" aria-label="Main navigation"><a href="shop.html" data-nav="shop">Collection</a><a href="about.html" data-nav="about">Our philosophy</a><a href="lookbook.html" data-nav="lookbook">Visual index</a><a href="contact.html" data-nav="contact">Contact</a></nav><div class="nav-actions"><a class="nav-cta" href="shop.html">Explore <span>↗</span></a><button class="cart-trigger" type="button" aria-label="Open shopping bag">BAG <span class="cart-count">0</span></button></div></div></header>
<div class="cart-overlay" aria-hidden="true"><aside class="cart-drawer" aria-label="Shopping bag"><div class="cart-head"><div><p class="eyebrow">YOUR SELECTION</p><h2>Your bag <span class="cart-count">0</span></h2></div><button class="cart-close" aria-label="Close shopping bag">×</button></div><div class="cart-items"><p class="cart-empty">Your bag is taking a little break.<br>Let's find something useful.</p></div><div class="cart-foot"><div><span>SUBTOTAL</span><strong class="cart-subtotal">$0</strong></div><p>Shipping and taxes calculated at checkout.</p><button class="button button-primary checkout-button" type="button">Continue to checkout ↗</button><small>Demo storefront — checkout is not connected.</small></div></aside></div><div class="toast" role="status" aria-live="polite"></div>`;
const footer = `
<footer class="site-footer"><div class="container"><div class="footer-main"><div class="footer-brand"><a class="brand-lockup" href="index.html"><span class="brand-symbol">N<span>.</span></span><span class="brand-name">NEXORA<small>TECHNOLOGY, REFINED.</small></span></a><p>Thoughtfully engineered essentials.<br>Designed for what comes next.</p></div><div class="footer-column"><span>EXPLORE</span><a href="shop.html">Collection</a><a href="about.html">Our philosophy</a><a href="lookbook.html">Visual index</a></div><div class="footer-column"><span>LET'S TALK</span><a href="contact.html">Contact</a><a href="mailto:hello@nexora.example">Email us</a><a href="contact.html">Support</a></div><div class="footer-news"><span>THE NEXT NOTE</span><p>Occasional updates from the NEXORA world.</p><form class="newsletter-form"><input type="email" aria-label="Email address" placeholder="Email address" required><button aria-label="Subscribe" type="submit">↗</button><p class="form-message" aria-live="polite"></p></form></div></div><div class="footer-bottom"><span>© 2026 NEXORA. A CONCEPT BRAND BY QEVRO.</span><span>DESIGNED WITH INTENT <b>✳</b></span><a href="#top" class="back-top">BACK TO TOP ↑</a></div><p class="concept-note">NEXORA is a self-initiated concept project. Products and prices are illustrative and are not available for purchase.</p></div></footer>`;
document.querySelector("[data-site-header]")?.insertAdjacentHTML("afterbegin", header);
document.querySelector("[data-site-footer]")?.insertAdjacentHTML("afterbegin", footer);
const page = document.body.dataset.page;
document.querySelectorAll("[data-nav]").forEach(link => { if(link.dataset.nav === page) link.classList.add("active"); });

const menuToggle = document.querySelector(".menu-toggle");
menuToggle?.addEventListener("click", () => { const open = menuToggle.getAttribute("aria-expanded") !== "true"; menuToggle.setAttribute("aria-expanded", String(open)); document.querySelector(".main-nav")?.classList.toggle("nav-open", open); document.body.classList.toggle("menu-open", open); });
document.querySelectorAll(".main-nav a").forEach(a => a.addEventListener("click", () => { menuToggle?.setAttribute("aria-expanded","false"); document.querySelector(".main-nav")?.classList.remove("nav-open"); document.body.classList.remove("menu-open"); }));

let bag = [];
try {
  const stored = JSON.parse(localStorage.getItem("nexora-bag") || "[]");
  bag = Array.isArray(stored) ? stored.filter(item => item && NEXORA_PRODUCTS[item.id] && Number.isInteger(item.qty) && item.qty > 0).map(item => ({id:item.id,qty:Math.min(9,item.qty),finish:["Titanium","Graphite","Blue"].includes(item.finish)?item.finish:"Titanium"})) : [];
} catch { bag = []; }
const money = n => "$" + Number(n).toLocaleString("en-US");
function saveBag(){ try { localStorage.setItem("nexora-bag", JSON.stringify(bag)); } catch {} renderBag(); }
function renderBag(){
  const count = bag.reduce((sum,item)=>sum+item.qty,0);
  document.querySelectorAll(".cart-count").forEach(el=>el.textContent=count);
  const items = document.querySelector(".cart-items");
  if(items){ if(!bag.length) items.innerHTML='<p class="cart-empty">Your bag is taking a little break.<br>Let\'s find something useful.</p>'; else items.innerHTML=bag.map(item=>{const p=NEXORA_PRODUCTS[item.id];return `<article class="cart-item"><img src="${p.image}" alt=""><div><b>${p.name}</b><small>${item.finish || "Titanium"}</small><div class="cart-quantity"><button type="button" data-cart-qty="minus" data-id="${item.id}" data-finish="${item.finish || "Titanium"}" aria-label="Decrease ${p.name} quantity">−</button><span>Qty ${item.qty}</span><button type="button" data-cart-qty="plus" data-id="${item.id}" data-finish="${item.finish || "Titanium"}" aria-label="Increase ${p.name} quantity">+</button></div><strong>${money(p.price*item.qty)}</strong><button data-remove="${item.id}" data-finish="${item.finish || "Titanium"}">Remove</button></div></article>`;}).join(""); }
  const subtotal = bag.reduce((sum,item)=>sum+NEXORA_PRODUCTS[item.id].price*item.qty,0);
  document.querySelectorAll(".cart-subtotal").forEach(el=>el.textContent=money(subtotal));
}
function toast(message){const el=document.querySelector(".toast");if(!el)return;el.textContent=message;el.classList.add("toast-show");window.clearTimeout(toast.timer);toast.timer=window.setTimeout(()=>el.classList.remove("toast-show"),2600);}
function addToBag(id,qty=1,finish="Titanium"){if(!NEXORA_PRODUCTS[id])return;qty=Math.max(1,Math.min(9,Number(qty)||1));if(!["Titanium","Graphite","Blue"].includes(finish))finish="Titanium";const existing=bag.find(item=>item.id===id&&item.finish===finish);if(existing)existing.qty=Math.min(9,existing.qty+qty);else bag.push({id,qty,finish});saveBag();toast("Added to your bag.");}
renderBag();
const overlay=document.querySelector(".cart-overlay");
function openCart(){overlay?.classList.add("cart-open");overlay?.setAttribute("aria-hidden","false");document.body.classList.add("cart-visible");}
function closeCart(){overlay?.classList.remove("cart-open");overlay?.setAttribute("aria-hidden","true");document.body.classList.remove("cart-visible");}
document.querySelector(".cart-trigger")?.addEventListener("click",openCart);
document.querySelector(".cart-close")?.addEventListener("click",closeCart);
overlay?.addEventListener("click",e=>{if(e.target===overlay)closeCart();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();document.querySelector(".main-nav")?.classList.remove("nav-open");menuToggle?.setAttribute("aria-expanded","false");}});
document.querySelector(".cart-items")?.addEventListener("click",e=>{const qtyButton=e.target.closest("[data-cart-qty]");if(qtyButton){const item=bag.find(entry=>entry.id===qtyButton.dataset.id&&entry.finish===(qtyButton.dataset.finish||"Titanium"));if(item){item.qty=Math.max(1,Math.min(9,item.qty+(qtyButton.dataset.cartQty==="plus"?1:-1)));saveBag();}return;}const btn=e.target.closest("[data-remove]");if(btn){bag=bag.filter(item=>!(item.id===btn.dataset.remove&&item.finish===(btn.dataset.finish||"Titanium")));saveBag();}});
document.querySelector(".checkout-button")?.addEventListener("click",()=>toast("Checkout is a demo and is not connected."));
// Product-page add-to-cart handler is registered once below, after product details are initialized.

// Product detail page
if(page==="product"){
 const requestedId=new URLSearchParams(location.search).get("id")||"nexora-one";const id=NEXORA_PRODUCTS[requestedId]?requestedId:"nexora-one";const p=NEXORA_PRODUCTS[id];
 document.title=p.name+" — NEXORA";document.querySelector("#crumb-product").textContent=p.name;document.querySelector("#detail-category").textContent=p.category;document.querySelector("#detail-name").textContent=p.name;document.querySelector("#detail-description").textContent=p.description;document.querySelector("#detail-price").textContent=money(p.price);document.querySelector("#detail-overview").textContent=p.overview;const img=document.querySelector("#detail-image");img.src=p.image;img.alt=p.name;
 document.querySelectorAll("[data-quantity]").forEach(btn=>btn.addEventListener("click",()=>{const out=document.querySelector("#quantity");out.textContent=Math.max(1,Math.min(9,Number(out.textContent)+(btn.dataset.quantity==="plus"?1:-1)));}));
 document.querySelectorAll(".finish-swatch").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".finish-swatch").forEach(b=>b.classList.remove("selected"));btn.classList.add("selected");document.querySelector("#finish-name").textContent=btn.dataset.finish;}));
 document.querySelector("#add-to-cart")?.addEventListener("click",()=>{const qty=Number(document.querySelector("#quantity").textContent);const finish=document.querySelector("#finish-name").textContent;addToBag(id,qty,finish);openCart();});
}

// Collection filters, live search and sorting
if(page==="shop"){
 const grid=document.querySelector("#shop-products");const cards=[...grid.querySelectorAll(".product-card")];const search=document.querySelector("#product-search");const resultCount=document.querySelector("#product-result-count");let active=new URLSearchParams(location.search).get("category")||"all";let query="";
 function apply(){
  let visible=0;
  cards.forEach(card=>{const categoryMatch=active==="all"||card.dataset.category===active;const textMatch=card.textContent.toLowerCase().includes(query);card.hidden=!(categoryMatch&&textMatch);if(!card.hidden)visible++;});
  document.querySelectorAll(".filter-button").forEach(btn=>btn.classList.toggle("active",btn.dataset.filter===active));
  document.querySelector("#empty-products").hidden=visible!==0;
  if(resultCount)resultCount.textContent=visible+" "+(visible===1?"PRODUCT":"PRODUCTS");
 }
 document.querySelectorAll(".filter-button").forEach(btn=>btn.addEventListener("click",()=>{active=btn.dataset.filter;apply();}));
 search?.addEventListener("input",e=>{query=e.target.value.trim().toLowerCase();apply();});
 document.querySelector("#sort-products").addEventListener("change",e=>{const sorted=[...cards].sort((a,b)=>e.target.value==="low"?Number(a.dataset.price)-Number(b.dataset.price):e.target.value==="high"?Number(b.dataset.price)-Number(a.dataset.price):cards.indexOf(a)-cards.indexOf(b));sorted.forEach(card=>grid.appendChild(card));});
 apply();
}

// Demo newsletter and contact interactions
document.querySelectorAll(".newsletter-form").forEach(form=>form.addEventListener("submit",e=>{e.preventDefault();const msg=form.querySelector(".form-message");if(msg)msg.textContent="Thanks for your interest — this demo signup is not connected to a mailing list.";form.reset();}));
document.querySelector("#contact-form")?.addEventListener("submit",e=>{e.preventDefault();const msg=document.querySelector("#contact-message");msg.textContent="Thanks for reaching out. This is a portfolio demo, so your message has not been sent to a live inbox.";msg.classList.add("message-highlight");e.target.reset();});
