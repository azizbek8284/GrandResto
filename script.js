// script.js - handles rendering, auth, cart, comments (front-end only)
(function(){
  // helpers
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const getUser = () => JSON.parse(localStorage.getItem('user') || 'null');
  const setUser = (u) => { localStorage.setItem('user', JSON.stringify(u)); updateAuthUI(); };
  const getCart = () => JSON.parse(localStorage.getItem('cart') || '[]');
  const setCart = (c) => { localStorage.setItem('cart', JSON.stringify(c)); updateCartCount(); };

  // Update auth UI
  function updateAuthUI(){
    const user = getUser();
    const badge = document.getElementById('userBadge');
    const authBtn = document.getElementById('authBtn');
    const authBtnSingle = document.getElementById('authBtnSingle');
    const authBtnCart = document.getElementById('authBtnCart');
    const authBtnCartTop = document.getElementById('authBtnCartTop');
    if(badge) badge.textContent = user ? ('Salom, ' + user.name) : '';
    if(authBtn) authBtn.textContent = user ? 'Chiqish' : "Kirish / Ro'yxatdan o'tish";
    if(authBtnSingle) authBtnSingle.textContent = user ? 'Chiqish' : 'Kirish';
    if(authBtnCart) authBtnCart.textContent = user ? 'Chiqish' : 'Kirish';
    // bind logout/login behavior
    [authBtn, authBtnSingle, authBtnCart, authBtnCartTop].forEach(btn=>{
      if(!btn) return;
      btn.onclick = (e) => {
        if(getUser()){
          localStorage.removeItem('user');
          updateAuthUI();
          window.location.href = 'index.html';
        } else {
          window.location.href = 'login.html';
        }
      }
    });
  }

  // Cart count UI
  function updateCartCount(){
    const c = getCart();
    const el = document.getElementById('cartCount');
    const el2 = document.getElementById('cartCountSingle');
    if(el) el.textContent = c.length || 0;
    if(el2) el2.textContent = c.length || 0;
  }

  // Render products on index.html
  function renderProducts(){
    const container = document.getElementById('productsContainer');
    if(!container) return;
    const cats = ['lavash','hotdog','burger','ichimlik'];
    const titles = {lavash:'Lavash', hotdog:'Hot Dog', burger:'Burger', ichimlik:'Ichimliklar'};
    container.innerHTML = '';
    cats.forEach(cat=>{
      const catProducts = products.filter(p=>p.category===cat);
      const section = document.createElement('section');
      section.id = cat;
      section.className = 'mb-5';
      section.innerHTML = `<h3 class="mb-3">${titles[cat]}</h3><div class="row" id="row-${cat}"></div>`;
      container.appendChild(section);
      const row = section.querySelector(`#row-${cat}`);
      catProducts.forEach(p=>{
        const col = document.createElement('div');
        col.className = 'col-md-3 mb-3';
        col.innerHTML = `
          <div class="card h-100">
            <img src="${p.img}" class="card-img-top product-img" alt="${p.name}" onerror="this.src='https://via.placeholder.com/400x250?text=No+Image'">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">${p.name}</h5>
              <p class="card-text mb-1">${p.desc}</p>
              <p class="fw-bold mb-2">${p.price} so'm</p>
              <div class="mt-auto">
                <a href="singlePage.html?id=${p.id}" class="btn btn-outline-primary btn-sm me-2">Ko'rish</a>
                <button class="btn btn-primary btn-sm add-to-cart" data-id="${p.id}">Savatga qo'shish</button>
              </div>
            </div>
          </div>
        `;
        row.appendChild(col);
      });
    });

    // bind add-to-cart
    $$('.add-to-cart').forEach(btn=>{
      btn.addEventListener('click', (e)=>{
        const user = getUser();
        if(!user){
          alert('Iltimos, xarid qilish uchun ro\'yxatdan o\'ting.');
          window.location.href = 'login.html';
          return;
        }
        const id = Number(btn.dataset.id);
        const cart = getCart();
        cart.push({ id, qty:1 });
        setCart(cart);
        alert('Mahsulot savatga qo\'shildi.');
      });
    });
  }

  // Render product detail on singlePage.html
  function renderProductDetail(){
    const el = document.getElementById('productDetail');
    if(!el) return;
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get('id'));
    const p = products.find(x=>x.id===id);
    if(!p){
      el.innerHTML = '<p>Mahsulot topilmadi.</p>';
      return;
    }
    el.innerHTML = `
      <div class="row">
        <div class="col-md-6">
          <img src="${p.img}" class="img-fluid" onerror="this.src='https://via.placeholder.com/600x400?text=No+Image'">
        </div>
        <div class="col-md-6">
          <h2>${p.name}</h2>
          <p class="lead fw-bold">${p.price} so'm</p>
          <p>${p.desc}</p>
          <div class="mb-3">
            <button id="addSingle" class="btn btn-success">Savatga qo'shish</button>
            <a href="index.html" class="btn btn-link">Ortga</a>
          </div>
        </div>
      </div>
    `;
    document.getElementById('addSingle').addEventListener('click', ()=>{
      const user = getUser();
      if(!user){
        alert('Xarid uchun kirishingiz kerak.');
        window.location.href = 'login.html';
        return;
      }
      const cart = getCart();
      cart.push({ id: p.id, qty: 1 });
      setCart(cart);
      alert('Savatingizga qo\'shildi.');
    });
  }

  // Render cart page
  function renderCartPage(){
    const el = document.getElementById('cartItems');
    if(!el) return;
    const cart = getCart();
    if(cart.length===0){
      el.innerHTML = '<p>Savat bo\'sh.</p>';
      return;
    }
    let html = '<ul class="list-group mb-3">';
    let total = 0;
    cart.forEach((item, idx)=>{
      const p = products.find(x=>x.id===item.id);
      if(!p) return;
      total += p.price * item.qty;
      html += `<li class="list-group-item d-flex justify-content-between align-items-start">
        <div>
          <div class="fw-bold">${p.name}</div>
          ${p.desc}
        </div>
        <div>
          <div>${p.price} so'm</div>
          <div class="mt-2">
            <button class="btn btn-sm btn-outline-secondary decrease" data-idx="${idx}">-</button>
            <span class="mx-2">${item.qty}</span>
            <button class="btn btn-sm btn-outline-secondary increase" data-idx="${idx}">+</button>
            <button class="btn btn-sm btn-danger ms-2 remove" data-idx="${idx}">O'chirish</button>
          </div>
        </div>
      </li>`;
    });
    html += `</ul><div class="fw-bold">Jami: ${total} so'm</div>`;
    el.innerHTML = html;

    // bind controls
    $$('.decrease').forEach(b=>{
      b.onclick = ()=> {
        const idx = Number(b.dataset.idx);
        const cart = getCart();
        if(cart[idx].qty>1) cart[idx].qty--;
        else cart.splice(idx,1);
        setCart(cart);
        renderCartPage();
      }
    });
    $$('.increase').forEach(b=>{
      b.onclick = ()=> {
        const idx = Number(b.dataset.idx);
        const cart = getCart();
        cart[idx].qty++;
        setCart(cart);
        renderCartPage();
      }
    });
    $$('.remove').forEach(b=>{
      b.onclick = ()=> {
        const idx = Number(b.dataset.idx);
        const cart = getCart();
        cart.splice(idx,1);
        setCart(cart);
        renderCartPage();
      }
    });
  }

  // Checkout handling
  function bindCheckout(){
    const btn = $('#checkoutBtn');
    if(!btn) return;
    const cardDetails = $('#cardDetails');
    $$('input[name="pay"]').forEach(r=>{
      r.onchange = ()=> {
        if(r.value==='card' && r.checked) cardDetails.style.display = 'block';
        if(r.value==='cash' && r.checked) cardDetails.style.display = 'none';
      }
    });
    btn.onclick = ()=>{
      const user = getUser();
      if(!user){
        alert('Buyurtma uchun kirishingiz kerak.');
        window.location.href = 'login.html';
        return;
      }
      const cart = getCart();
      if(cart.length===0){
        $('#checkoutMsg').textContent = 'Savat bo\'sh.';
        return;
      }
      const pay = document.querySelector('input[name="pay"]:checked').value;
      if(pay==='card'){
        const num = $('#cardNumber').value.trim();
        const name = $('#cardName').value.trim();
        if(!num || !name){
          $('#checkoutMsg').textContent = 'Iltimos karta ma\'lumotlarini to\'ldiring.';
          return;
        }
      }
      // fake checkout
      localStorage.removeItem('cart');
      updateCartCount();
      $('#checkoutMsg').textContent = 'Buyurtmangiz qabul qilindi. Rahmat!';
    };
  }

  // Auth (login/register) handling on login.html
  function bindAuthForms(){
    if(!$('#doRegister') || !$('#doLogin')) return;
    $('#doRegister').onclick = ()=>{
      const name = $('#regName').value.trim();
      const email = $('#regEmail').value.trim();
      const pass = $('#regPassword').value;
      if(!name || !email || !pass){ $('#loginMsg').textContent = 'Iltimos barcha maydonlarni to\'ldiring.'; return; }
      const existing = (localStorage.getItem('users') && JSON.parse(localStorage.getItem('users')) || []).find(u=>u.email===email);
      if(existing){ $('#loginMsg').textContent = 'Bunday email bilan ro\'yxatdan o\'tilgan.'; return; }
      const newUser = { name, email, pass };
      const all = (localStorage.getItem('users') && JSON.parse(localStorage.getItem('users')) || []);
      all.push(newUser);
      localStorage.setItem('users', JSON.stringify(all));
      setUser({ name, email });
      window.location.href = 'index.html';
    };
    $('#doLogin').onclick = ()=>{
      const email = $('#loginEmail').value.trim();
      const pass = $('#loginPassword').value;
      const all = (localStorage.getItem('users') && JSON.parse(localStorage.getItem('users')) || []);
      const found = all.find(u=>u.email===email && u.pass===pass);
      if(found){
        setUser({ name: found.name, email: found.email });
        window.location.href = 'index.html';
      } else {
        $('#loginMsg').textContent = 'Email yoki parol xato.';
      }
    };
  }

  // Comments
  function renderComments(){
    const listEl = $('#commentsList');
    if(!listEl) return;
    const comments = JSON.parse(localStorage.getItem('comments') || '[]');
    listEl.innerHTML = comments.map(c=>`<div class="mb-2"><strong>${escapeHtml(c.name)}</strong><p>${escapeHtml(c.text)}</p></div>`).join('');
    $('#leaveComment').onclick = ()=>{
      const name = $('#commentName').value.trim() || 'Anonim';
      const text = $('#commentText').value.trim();
      if(!text) return alert('Izoh yozing.');
      const comments = JSON.parse(localStorage.getItem('comments') || '[]');
      comments.unshift({ name, text, date: new Date().toISOString() });
      localStorage.setItem('comments', JSON.stringify(comments));
      renderComments();
      $('#commentName').value = '';
      $('#commentText').value = '';
    };
  }

  // small helper to escape HTML
  function escapeHtml(str){ return String(str).replace(/[&<>"']/g, s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s])); }

  // init on page load
  document.addEventListener('DOMContentLoaded', ()=>{
    updateAuthUI();
    updateCartCount();
    renderProducts();
    renderProductDetail();
    renderCartPage();
    bindCheckout();
    bindAuthForms();
    renderComments();
  });

})();
function addComment() {
    let name = document.getElementById("commentName").value.trim();
    let text = document.getElementById("commentText").value.trim();

    if (!name || !text) {
        alert("Iltimos, barcha maydonlarni to‘ldiring!");
        return;
    }

    let date = new Date().toLocaleDateString('uz-UZ');
    let commentsList = document.getElementById("commentsList");

    let commentHTML = `
        <div class="comment">
            <div class="comment-avatar">
                <img src="https://i.pravatar.cc/50?u=${name}" alt="User">
            </div>
            <div class="comment-body">
                <div class="comment-header">
                    <span class="comment-name">${name}</span>
                    <span class="comment-date">${date}</span>
                </div>
                <p class="comment-text">${text}</p>
            </div>
        </div>
    `;

    commentsList.innerHTML += commentHTML;

    // Formani tozalash
    document.getElementById("commentName").value = "";
    document.getElementById("commentText").value = "";
}
