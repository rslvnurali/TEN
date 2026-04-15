// Данные о товарах
const products = [];
for (let i = 1; i <= 12; i++) {
    products.push({
        id: i,
        name: `TEN Air Max v${i}`,
        category: "Кроссовки для бега",
        price: 8900 + (i * 100),
        image: `https://picsum.photos/400/400?random=${i}` // Заглушки для фото
    });
}

let cart = [];

// Рендер товаров
const container = document.getElementById('product-container');
products.forEach(product => {
    container.innerHTML += `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-cat">${product.category}</div>
                <div class="product-price">${product.price} руб.</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Добавить в корзину</button>
            </div>
        </div>
    `;
});

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartItems = document.getElementById('cart-items');
    const totalEl = document.getElementById('total-price');
    
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <p><b>${item.name}</b></p>
                    <p>${item.price} руб.</p>
                </div>
                <button onclick="removeFromCart(${index})">❌</button>
            </div>
        `;
    });
    totalEl.innerText = total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = (modal.style.display === 'block') ? 'none' : 'block';
}