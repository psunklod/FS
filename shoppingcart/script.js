const products = [
    { id: 1, name: 'Laptop', price: 999 },
    { id: 2, name: 'Phone', price: 699 },
    { id: 3, name: 'Tablet', price: 399 },
    { id: 4, name: 'Headphones', price: 149 },
    { id: 5, name: 'Monitor', price: 299 },
    { id: 6, name: 'Keyboard', price: 89 }
];

let cart = {};

const productsContainer = document.getElementById('products');
const cartContainer = document.getElementById('cart');
const totalItemsSpan = document.getElementById('totalItems');
const totalPriceSpan = document.getElementById('totalPrice');

function renderProducts() {
    productsContainer.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-name">${product.name}</div>
            <div class="product-price">$${product.price}</div>
            <div class="quantity-control">
                <input type="number" class="quantity-input" value="1" min="1" data-id="${product.id}">
            </div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productsContainer.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const input = document.querySelector(`.quantity-input[data-id="${productId}"]`);
    const quantity = parseInt(input.value) || 1;

    if (cart[productId]) {
        cart[productId].quantity += quantity;
    } else {
        cart[productId] = {
            ...product,
            quantity: quantity
        };
    }

    input.value = 1;
    updateCart();
}

function updateCart() {
    cartContainer.innerHTML = '';
    let totalItems = 0;
    let totalPrice = 0;

    if (Object.keys(cart).length === 0) {
        cartContainer.innerHTML = '<p class="empty-message">Your cart is empty</p>';
    } else {
        Object.values(cart).forEach(item => {
            const itemTotal = item.price * item.quantity;
            totalItems += item.quantity;
            totalPrice += itemTotal;

            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price} x ${item.quantity} = $${itemTotal}</div>
                </div>
                <div class="cart-item-controls">
                    <button onclick="increaseQuantity(${item.id})">+</button>
                    <button onclick="decreaseQuantity(${item.id})">-</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            `;
            cartContainer.appendChild(cartItem);
        });
    }

    totalItemsSpan.textContent = totalItems;
    totalPriceSpan.textContent = totalPrice.toFixed(2);
}

function increaseQuantity(productId) {
    if (cart[productId]) {
        cart[productId].quantity++;
        updateCart();
    }
}

function decreaseQuantity(productId) {
    if (cart[productId]) {
        if (cart[productId].quantity > 1) {
            cart[productId].quantity--;
        } else {
            delete cart[productId];
        }
        updateCart();
    }
}

function removeFromCart(productId) {
    delete cart[productId];
    updateCart();
}

renderProducts();
