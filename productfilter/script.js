const products = [
    { id: 1, name: 'Laptop', category: 'Electronics', price: 999, description: 'High-performance laptop' },
    { id: 2, name: 'Phone', category: 'Electronics', price: 699, description: 'Latest smartphone' },
    { id: 3, name: 'T-Shirt', category: 'Clothing', price: 25, description: 'Cotton t-shirt' },
    { id: 4, name: 'Jeans', category: 'Clothing', price: 60, description: 'Denim jeans' },
    { id: 5, name: 'Pizza', category: 'Food', price: 15, description: 'Delicious pizza' },
    { id: 6, name: 'Coffee', category: 'Food', price: 5, description: 'Fresh coffee' },
    { id: 7, name: 'JavaScript Book', category: 'Books', price: 35, description: 'Learn JavaScript' },
    { id: 8, name: 'HTML Guide', category: 'Books', price: 25, description: 'Complete HTML guide' },
    { id: 9, name: 'Tablet', category: 'Electronics', price: 399, description: 'Portable tablet' },
    { id: 10, name: 'Sweater', category: 'Clothing', price: 50, description: 'Warm sweater' },
    { id: 11, name: 'Burger', category: 'Food', price: 12, description: 'Juicy burger' },
    { id: 12, name: 'CSS Book', category: 'Books', price: 30, description: 'Master CSS' }
];

const productsContainer = document.getElementById('products');
const productCountSpan = document.getElementById('productCount');
const categoryFilter = document.getElementById('categoryFilter');

function filterProducts() {
    const selectedCategory = categoryFilter.value;
    const filtered = selectedCategory ? products.filter(p => p.category === selectedCategory) : products;

    renderProducts(filtered);
    productCountSpan.textContent = filtered.length;
}

function renderProducts(productsToShow) {
    productsContainer.innerHTML = '';

    if (productsToShow.length === 0) {
        productsContainer.innerHTML = '<div class="empty-message">No products found in this category</div>';
    } else {
        productsToShow.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-name">${product.name}</div>
                <span class="product-category">${product.category}</span>
                <div class="product-price">$${product.price}</div>
                <div class="product-description">${product.description}</div>
            `;
            productsContainer.appendChild(card);
        });
    }
}

renderProducts(products);
