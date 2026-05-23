const products = [
      { id: 1, name: "Wireless Earbuds Pro", cat: "Tech", price: 1499, old: 2499, rating: 4.5, badge: "sale", icon: "ti-headphones", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=75&auto=format&fit=crop" },
      { id: 2, name: "Linen Casual Shirt", cat: "Fashion", price: 899, old: null, rating: 4.2, badge: "new", icon: "ti-shirt", img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&q=75&auto=format&fit=crop" },
      { id: 3, name: "Ceramic Desk Plant", cat: "Home", price: 349, old: null, rating: 4.8, badge: null, icon: "ti-plant", img: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&q=75&auto=format&fit=crop" },
      { id: 4, name: "Running Shoes X", cat: "Sports", price: 2999, old: 3999, rating: 4.6, badge: "sale", icon: "ti-shoe", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=75&auto=format&fit=crop" },
      { id: 5, name: "Face Serum Kit", cat: "Beauty", price: 649, old: null, rating: 4.3, badge: "new", icon: "ti-droplet", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=75&auto=format&fit=crop" },
      { id: 6, name: "Minimalist Watch", cat: "Fashion", price: 3499, old: 4999, rating: 4.7, badge: "sale", icon: "ti-clock", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=75&auto=format&fit=crop" },
      { id: 7, name: "Smart Notebook", cat: "Books", price: 299, old: null, rating: 4.4, badge: null, icon: "ti-notebook", img: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=75&auto=format&fit=crop" },
      { id: 8, name: "Bluetooth Speaker", cat: "Tech", price: 1999, old: 2799, rating: 4.5, badge: "sale", icon: "ti-speakerphone", img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=75&auto=format&fit=crop" },
      { id: 9, name: "Yoga Mat Deluxe", cat: "Sports", price: 799, old: null, rating: 4.3, badge: "new", icon: "ti-activity", img: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&q=75&auto=format&fit=crop" },
      { id: 10, name: "Pour Over Coffee Kit", cat: "Food", price: 1199, old: null, rating: 4.9, badge: "new", icon: "ti-coffee", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=75&auto=format&fit=crop" },
      { id: 11, name: "Linen Throw Blanket", cat: "Home", price: 1499, old: 1999, rating: 4.6, badge: "sale", icon: "ti-home", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=75&auto=format&fit=crop" },
      { id: 12, name: "Vitamin C Tablets", cat: "Beauty", price: 249, old: null, rating: 4.1, badge: null, icon: "ti-pill", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=75&auto=format&fit=crop" },
    ];

    let cart = {}, wishlist = new Set(), activeCat = "All", priceF = "all", sortMode = "default", curSlide = 0, slideTimer, activeDrawer = null;
    const fmt = n => "₹" + n.toLocaleString("en-IN");
    const starStr = r => { let s = ""; for (let i = 0; i < 5; i++)s += i < Math.floor(r) ? "★" : "☆"; return s + " " + r.toFixed(1) };
    const getP = id => products.find(x => x.id === id);

    function updateBadges() {
      const cn = Object.values(cart).reduce((a, b) => a + b, 0);
      const cb = document.getElementById("cbadge"); cb.textContent = cn; cb.style.display = cn ? "flex" : "none";
      const wn = wishlist.size;
      const wb = document.getElementById("wbadge"); wb.textContent = wn; wb.style.display = wn ? "flex" : "none";
      document.getElementById("cartNavBtn").classList.toggle("on", activeDrawer === "cart");
      document.getElementById("wishNavBtn").classList.toggle("on", activeDrawer === "wish");
    }

    function openDrawer(type) {
      if (activeDrawer === type) { closeDrawer(); return; }
      if (activeDrawer) _closeDrawer(activeDrawer);
      activeDrawer = type;
      document.getElementById("backdrop").classList.add("show");
      document.getElementById(type + "Drawer").classList.add("open");
      type === "cart" ? renderCartDrawer() : renderWishDrawer();
      updateBadges();
    }
    function closeDrawer() {
      if (activeDrawer) _closeDrawer(activeDrawer);
      activeDrawer = null;
      document.getElementById("backdrop").classList.remove("show");
      updateBadges();
    }
    function _closeDrawer(type) { document.getElementById(type + "Drawer").classList.remove("open") }

    function thumb(pr) {
      return `<div class="cthumb"><img src="${pr.img}" alt="${pr.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div style="display:none;width:100%;height:100%;align-items:center;justify-content:center"><i class="ti ${pr.icon}" style="font-size:22px;color:#ccc"></i></div></div>`;
    }

    function renderCartDrawer() {
      const keys = Object.keys(cart).filter(id => cart[id] > 0);
      const body = document.getElementById("cartBody"), foot = document.getElementById("cartFooter");
      if (!keys.length) { body.innerHTML = `<div class="panel-empty"><i class="ti ti-shopping-cart"></i><p>Your cart is empty.<br>Add something you love!</p><button class="go-shop-btn" onclick="closeDrawer()">Browse Products</button></div>`; foot.innerHTML = ""; return; }
      body.innerHTML = keys.map(id => { const pr = getP(+id), q = cart[id]; return `<div class="ci">${thumb(pr)}<div class="cinfo"><div class="cname">${pr.name}</div><div class="ccat">${pr.cat}</div><div class="cprice">${fmt(pr.price * q)}</div><div class="cqty"><button class="qb" onclick="chgQty(${pr.id},-1)">−</button><span class="qn">${q}</span><button class="qb" onclick="chgQty(${pr.id},1)">+</button></div></div><div class="cright"><button class="del-btn" onclick="remCart(${pr.id})"><i class="ti ti-trash"></i></button></div></div>`; }).join("");
      const sub = keys.reduce((a, id) => a + getP(+id).price * cart[id], 0);
      const del = sub > 999 ? 0 : 99, tax = Math.round(sub * 0.18), total = sub + del + tax;
      foot.innerHTML = `<div class="sum-box"><div class="sum-row"><span>Subtotal</span><span>${fmt(sub)}</span></div><div class="sum-row"><span>Delivery</span><span>${del === 0 ? "🎉 Free" : fmt(del)}</span></div><div class="sum-row"><span>GST (18%)</span><span>${fmt(tax)}</span></div><div class="sum-row big"><span>Total</span><span>${fmt(total)}</span></div></div><button class="co-btn" onclick="placeOrder()"><i class="ti ti-check"></i> Place Order — ${fmt(total)}</button>`;
    }

    function renderWishDrawer() {
      const body = document.getElementById("wishBody"), foot = document.getElementById("wishFooter");
      foot.innerHTML = "";
      if (!wishlist.size) { body.innerHTML = `<div class="panel-empty"><i class="ti ti-heart"></i><p>Your wishlist is empty.<br>Tap ♥ on a product to save it!</p><button class="go-shop-btn" onclick="closeDrawer()">Explore Products</button></div>`; return; }
      body.innerHTML = [...wishlist].map(id => { const pr = getP(id); return `<div class="ci">${thumb(pr)}<div class="cinfo"><div class="cname">${pr.name}</div><div class="ccat">${pr.cat}</div><div class="cprice">${fmt(pr.price)}</div><button class="wadd-btn" onclick="moveToCart(${id})">+ Add to Cart</button></div><div class="cright"><button class="del-btn" onclick="remWish(${id})"><i class="ti ti-x"></i></button></div></div>`; }).join("");
    }

    function addCart(e, id) { e.stopPropagation(); cart[id] = (cart[id] || 0) + 1; updateBadges(); renderShop(); showToast("Added to cart 🛒") }
    function buyNow(e, id) { e.stopPropagation(); cart[id] = (cart[id] || 0) + 1; updateBadges(); openDrawer("cart"); showToast("Buy now — " + getP(id).name) }
    function chgQty(id, d) { cart[id] = (cart[id] || 0) + d; if (cart[id] <= 0) delete cart[id]; updateBadges(); renderCartDrawer() }
    function remCart(id) { delete cart[id]; updateBadges(); renderCartDrawer(); showToast("Removed from cart") }
    function toggleWish(e, id) { e.stopPropagation(); wishlist.has(id) ? wishlist.delete(id) : wishlist.add(id); updateBadges(); renderShop(); if (activeDrawer === "wish") renderWishDrawer(); showToast(wishlist.has(id) ? "Saved to wishlist ♥" : "Removed from wishlist") }
    function remWish(id) { wishlist.delete(id); updateBadges(); renderWishDrawer(); showToast("Removed from wishlist") }
    function moveToCart(id) { cart[id] = (cart[id] || 0) + 1; wishlist.delete(id); updateBadges(); renderWishDrawer(); showToast(getP(id).name + " moved to cart 🛒") }
    function placeOrder() { cart = {}; updateBadges(); renderCartDrawer(); closeDrawer(); showToast("🎉 Order placed! Thank you.") }

    function getList() {
      let l = [...products];
      if (activeCat !== "All") l = l.filter(p => p.cat === activeCat);
      if (priceF === "low") l = l.filter(p => p.price < 500);
      else if (priceF === "mid") l = l.filter(p => p.price >= 500 && p.price <= 2000);
      else if (priceF === "high") l = l.filter(p => p.price > 2000);
      const q = document.getElementById("searchInput").value.toLowerCase();
      if (q) l = l.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q));
      if (sortMode === "price-asc") l.sort((a, b) => a.price - b.price);
      else if (sortMode === "price-desc") l.sort((a, b) => b.price - a.price);
      else if (sortMode === "rating") l.sort((a, b) => b.rating - a.rating);
      return l;
    }

    function renderShop() {
      const l = getList(), g = document.getElementById("pgrid");
      if (!l.length) { g.innerHTML = '<div class="empty-msg">No products found.</div>'; return }
      g.innerHTML = l.map(pr => `<div class="pcard"><div class="pimg"><img src="${pr.img}" alt="${pr.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="pfb" style="display:none"><i class="ti ${pr.icon}"></i></div>${pr.badge ? `<span class="pbadge ${pr.badge}">${pr.badge === "new" ? "New" : "Sale"}</span>` : ""}<button class="wbtn${wishlist.has(pr.id) ? " on" : ""}" onclick="toggleWish(event,${pr.id})"><i class="ti ti-heart"></i></button></div><div class="pinfo"><div class="pname" title="${pr.name}">${pr.name}</div><div class="pcat">${pr.cat}</div><div class="ppricerow"><span class="price">${fmt(pr.price)}</span>${pr.old ? `<span class="pold">${fmt(pr.old)}</span>` : ""}</div><div class="stars">${starStr(pr.rating)}</div><div class="btnrow"><button class="buy-btn" onclick="buyNow(event,${pr.id})"><i class="ti ti-bolt"></i> Buy Now</button><button class="cart-btn" onclick="addCart(event,${pr.id})"><i class="ti ti-shopping-cart"></i> Cart</button></div></div></div>`).join("");
    }

    function filterCat(cat, el) { activeCat = cat; document.querySelectorAll(".cat").forEach(c => c.classList.remove("active")); el.classList.add("active"); renderShop() }
    function filterPrice(f, el) { priceF = f; document.querySelectorAll(".chip").forEach(c => c.classList.remove("on")); el.classList.add("on"); renderShop() }
    function filterAndGo(cat) { activeCat = cat; document.querySelectorAll(".cat").forEach(c => c.classList.remove("active")); const el = document.getElementById("cat-" + cat); if (el) el.classList.add("active"); renderShop(); closeDrawer(); document.querySelector(".main").scrollIntoView({ behavior: "smooth" }) }

    function goSlide(n) { curSlide = n; document.getElementById("sliderTrack").style.transform = `translateX(-${n * 100}%)`; document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("on", i === n)) }
    function startAuto() { slideTimer = setInterval(() => goSlide((curSlide + 1) % 4), 3500) }
    startAuto();
    document.getElementById("sliderTrack").addEventListener("mouseenter", () => clearInterval(slideTimer));
    document.getElementById("sliderTrack").addEventListener("mouseleave", () => { clearInterval(slideTimer); startAuto() });

    let tt;
    function showToast(msg) { const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2400) }

    renderShop(); updateBadges();

/* ── Chatbot logic ── */
    let chatOpen = false;
    let chatHistory = [];
    let chatBusy = false;

    const CHAT_SYSTEM = `You are ShopWave Assistant, a friendly and helpful AI shopping assistant for ShopWave, an online store.
The store sells these products (JSON):
${JSON.stringify([
  { id:1, name:"Wireless Earbuds Pro", cat:"Tech", price:1499, old:2499, rating:4.5, badge:"sale" },
  { id:2, name:"Linen Casual Shirt", cat:"Fashion", price:899, rating:4.2, badge:"new" },
  { id:3, name:"Ceramic Desk Plant", cat:"Home", price:349, rating:4.8 },
  { id:4, name:"Running Shoes X", cat:"Sports", price:2999, old:3999, rating:4.6, badge:"sale" },
  { id:5, name:"Face Serum Kit", cat:"Beauty", price:649, rating:4.3, badge:"new" },
  { id:6, name:"Minimalist Watch", cat:"Fashion", price:3499, old:4999, rating:4.7, badge:"sale" },
  { id:7, name:"Smart Notebook", cat:"Books", price:299, rating:4.4 },
  { id:8, name:"Bluetooth Speaker", cat:"Tech", price:1999, old:2799, rating:4.5, badge:"sale" },
  { id:9, name:"Yoga Mat Deluxe", cat:"Sports", price:799, rating:4.3, badge:"new" },
  { id:10, name:"Pour Over Coffee Kit", cat:"Food", price:1199, rating:4.9, badge:"new" },
  { id:11, name:"Linen Throw Blanket", cat:"Home", price:1499, old:1999, rating:4.6, badge:"sale" },
  { id:12, name:"Vitamin C Tablets", cat:"Beauty", price:249, rating:4.1 }
], null, 2)}

Rules:
- Prices are in Indian Rupees (₹). Always format as ₹X,XXX.
- Be concise and friendly. Use short answers (2-4 sentences max unless listing products).
- When recommending products, mention name, price, rating, and any sale/badge.
- Free delivery on orders above ₹999. GST of 18% applies at checkout.
- If asked something unrelated to shopping, politely redirect to the store.`;

    function toggleChat() {
      chatOpen = !chatOpen;
      document.getElementById('chat-window').classList.toggle('open', chatOpen);
      if (chatOpen && chatHistory.length === 0) {
        setTimeout(() => addBotMsg("Hi! 👋 I'm your ShopWave Assistant. Ask me about products, deals, or what to buy — I'm here to help!"), 300);
      }
      if (chatOpen) setTimeout(() => document.getElementById('chat-input').focus(), 350);
    }

    function autoResize(el) {
      el.style.height = 'auto';
      el.style.height = Math.min(el.scrollHeight, 80) + 'px';
    }

    function handleChatKey(e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChatMessage(); }
    }

    function sendSugg(el) {
      document.getElementById('chat-input').value = el.textContent;
      document.getElementById('chatSuggestions').style.display = 'none';
      sendChatMessage();
    }

    function addUserMsg(text) {
      const body = document.getElementById('chatBody');
      body.innerHTML += `<div class="ch-msg user"><div class="ch-bubble">${escHtml(text)}</div></div>`;
      scrollChat();
    }

    function addBotMsg(text) {
      const body = document.getElementById('chatBody');
      body.innerHTML += `<div class="ch-msg bot"><div class="ch-msg-avatar"><i class="ti ti-sparkles"></i></div><div class="ch-bubble">${escHtml(text)}</div></div>`;
      scrollChat();
    }

    function showTyping() {
      const body = document.getElementById('chatBody');
      body.innerHTML += `<div class="ch-msg bot ch-typing" id="chatTyping"><div class="ch-msg-avatar"><i class="ti ti-sparkles"></i></div><div class="ch-bubble"><span></span><span></span><span></span></div></div>`;
      scrollChat();
    }

    function hideTyping() {
      const t = document.getElementById('chatTyping');
      if (t) t.remove();
    }

    function scrollChat() {
      const body = document.getElementById('chatBody');
      body.scrollTop = body.scrollHeight;
    }

    function escHtml(str) {
      return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
    }

    async function sendChatMessage() {
      if (chatBusy) return;
      const input = document.getElementById('chat-input');
      const text = input.value.trim();
      if (!text) return;

      input.value = '';
      input.style.height = 'auto';
      document.getElementById('chat-send').disabled = true;
      chatBusy = true;

      addUserMsg(text);
      chatHistory.push({ role: 'user', content: text });
      showTyping();

      try {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 1000,
            system: CHAT_SYSTEM,
            messages: chatHistory
          })
        });
        const data = await res.json();
        const reply = (data.content || []).map(b => b.text || '').join('').trim() || "Sorry, I couldn't get a response. Please try again.";
        hideTyping();
        addBotMsg(reply);
        chatHistory.push({ role: 'assistant', content: reply });
      } catch (err) {
        hideTyping();
        addBotMsg("Oops! Something went wrong. Please try again in a moment.");

      }

      chatBusy = false;
      document.getElementById('chat-send').disabled = false;
      input.focus();
    }

    function closePopup(){
document.getElementById(
"chatPopup"
).style.display="none";
}

setTimeout(()=>{

document.getElementById(
"chatPopup"
).style.display="flex";

},1500);