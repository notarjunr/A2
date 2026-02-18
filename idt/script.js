/**
 * CAFE OCTANE - Professional Restaurant Edition
 * Phone: 8904748631
 */

const menuData = [
    { id: 1, cat: 'coffee', name: 'Nitro Cold Brew', price: 249, desc: 'Ultra-smooth velvet coffee infused with nitrogen.', img: '1517701604599-bb29b565090c', bestseller: true },
    { id: 2, cat: 'coffee', name: 'Charcoal Latte', price: 289, desc: 'Detox charcoal blend with vanilla.', img: '1534353473418-4cfa6c56fd38' },
    { id: 3, cat: 'coffee', name: 'Cortado', price: 180, desc: 'Equal parts espresso and warm silky milk.', img: '1510591509098-f4fdc6d0ff04' },
    { id: 4, cat: 'food', name: 'Truffle Avocado Toast', price: 450, desc: 'Sourdough toast with rare truffle oil.', img: '1525351484163-7529414344d8', bestseller: true },
    { id: 5, cat: 'food', name: 'Wild Mushroom Risotto', price: 550, desc: 'Creamy Arborio rice with porcini and herbs.', img: '1476124369491-e7addf5db371' },
    { id: 6, cat: 'food', name: 'Loaded Keema Brioche', price: 420, desc: 'Hand-pulled lamb on butter brioche.', img: '1475090169767-40ed8d18f67d' }
];

let cart = [];

window.addEventListener('DOMContentLoaded', () => {
    renderMenu('all');
    updateCartUI();
});

function renderMenu(category, btn) {
    const container = document.getElementById('menu-container');
    
    if(btn) {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
    }

    const filtered = menuData.filter(i => category === 'all' || i.cat === category);

    container.innerHTML = filtered.map(item => `
        <div class="menu-card">
            <img src="https://images.unsplash.com/photo-${item.img}?auto=format&fit=crop&w=800&q=80" alt="${item.name}">
            <div class="card-content">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <h3 style="font-family:'Playfair Display';">${item.name}</h3>
                    <span class="price">₹${item.price}</span>
                </div>
                <p style="color:#a0a0a0; font-size:0.85rem; line-height:1.6; margin-bottom:20px;">${item.desc}</p>
                <button class="cta-btn" onclick="addToCart(${item.id})" style="width:100%; padding:12px; cursor:pointer;">
                    ADD TO ORDER
                </button>
            </div>
        </div>
    `).join('');
}

function addToCart(id) {
    const item = menuData.find(p => p.id === id);
    const existing = cart.find(i => i.id === id);
    
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    
    updateCartUI();
    document.getElementById('cart-panel').classList.add('active');
}

function updateCartUI() {
    const cartItems = document.getElementById('cart-items');
    const totalEl = document.getElementById('total-price');
    const countEl = document.getElementById('count');
    
    let subtotal = 0;
    let totalQty = 0;

    cartItems.innerHTML = cart.map(item => {
        subtotal += (item.price * item.qty);
        totalQty += item.qty;
        return `
            <div style="display:flex; justify-content:space-between; margin-bottom:15px; border-bottom:1px solid #222; padding-bottom:10px;">
                <div>
                    <div style="font-weight:600; font-size:0.9rem;">${item.name.toUpperCase()}</div>
                    <div style="font-size:0.8rem; color:#888;">Qty: ${item.qty}</div>
                </div>
                <div style="font-weight:700; color:#c5a059;">₹${item.price * item.qty}</div>
            </div>
        `;
    }).join('');

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align:center; color:#666; margin-top:20px;">Your bag is empty</p>';
    }

    const tax = Math.round(subtotal * 0.05); // Re-added the 5% tax logic
    const finalTotal = subtotal + tax;

    if(countEl) countEl.innerText = totalQty;
    if(totalEl) totalEl.innerText = `₹${finalTotal}`;
}

function toggleCart() {
    document.getElementById('cart-panel').classList.toggle('active');
}

// FIXED: Professional WhatsApp Checkout with your number
function checkout() {
    if (cart.length === 0) return alert("Please add items to your order first.");

    const phoneNumber = "918904748631"; // Specific number for CAFE OCTANE
    const orderDetails = cart.map(i => `• ${i.name} [x${i.qty}] - ₹${i.price * i.qty}`).join('%0A');
    const total = document.getElementById('total-price').innerText;
    
    const message = `*CAFE OCTANE - NEW ORDER*%0A` +
                    `--------------------------%0A` +
                    `${orderDetails}%0A` +
                    `--------------------------%0A` +
                    `*GRAND TOTAL (Inc. Tax):* ${total}%0A%0A` +
                    `Please confirm this order.`;

    window.open(`https://wa.me/${phoneNumber}?text=${message}`);
}