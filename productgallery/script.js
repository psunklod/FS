let products = [];
let selectedProduct = null;

async function loadProducts() {
    try {
        const response = await fetch('products.json');
        products = await response.json();
        displayProducts();
    } catch (error) {
        console.error('Error loading products:', error);
        document.getElementById('gallery').innerHTML = '<p>Error loading products</p>';
    }
}

function displayProducts() {
    const gallery = document.getElementById('gallery');
    gallery.innerHTML = '';

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">$${product.price}</p>
            <p class="product-description">${product.description}</p>
            <button class="buy-btn" data-id="${product.id}">Buy Now</button>
        `;

        gallery.appendChild(card);
    });

    attachBuyListeners();
}

function attachBuyListeners() {
    const buyButtons = document.querySelectorAll('.buy-btn');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.dataset.id);
            openModal(productId);
        });
    });
}

function openModal(productId) {
    selectedProduct = products.find(p => p.id === productId);

    if (selectedProduct) {
        document.getElementById('modalTitle').textContent = selectedProduct.name;
        document.getElementById('modalImage').src = selectedProduct.image;
        document.getElementById('modalDescription').textContent = selectedProduct.description;
        document.getElementById('modalPrice').textContent = selectedProduct.price;
        document.getElementById('quantity').value = 1;
        document.getElementById('successMessage').style.display = 'none';
        
        document.getElementById('modal').classList.add('show');
    }
}

function closeModal() {
    document.getElementById('modal').classList.remove('show');
    selectedProduct = null;
}

function confirmPurchase() {
    const quantity = parseInt(document.getElementById('quantity').value);

    if (quantity < 1) {
        alert('Please enter a valid quantity');
        return;
    }

    const total = (selectedProduct.price * quantity).toFixed(2);
    document.getElementById('successMessage').style.display = 'block';
    
    setTimeout(() => {
        closeModal();
    }, 2000);
}

document.addEventListener('DOMContentLoaded', function() {
    loadProducts();

    const modal = document.getElementById('modal');
    const closeBtn = document.querySelector('.close');
    const confirmBtn = document.getElementById('confirmBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);
    confirmBtn.addEventListener('click', confirmPurchase);

    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });
});
