// script.js
// Product data
const products = [
    {
        id: 1,
        name: "Classic White T-Shirt",
        price: 29.99,
        category: "men",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "A comfortable and versatile white t-shirt made from 100% organic cotton. Perfect for everyday wear or layering under jackets and sweaters.",
        inStock: true,
        sizes: ["S", "M", "L", "XL"],
        colors: ["White", "Black", "Gray"]
    },
    {
        id: 2,
        name: "Floral Summer Dress",
        price: 59.99,
        category: "women",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "Light and airy floral dress perfect for summer days. Features a comfortable fit and beautiful pattern that transitions well from day to evening.",
        inStock: true,
        sizes: ["XS", "S", "M", "L"],
        colors: ["Multi-color"]
    },
    {
        id: 3,
        name: "Denim Jacket",
        price: 79.99,
        category: "men",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "Classic denim jacket with a modern fit. Made from durable denim that softens with each wear, this jacket is a timeless addition to any wardrobe.",
        inStock: true,
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["Light Blue", "Dark Blue", "Black"]
    },
    {
        id: 4,
        name: "Striped Blouse",
        price: 45.99,
        category: "women",
        image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "Elegant striped blouse for casual or office wear. Features a flattering cut and comfortable fabric that moves with you throughout the day.",
        inStock: true,
        sizes: ["XS", "S", "M", "L"],
        colors: ["Navy/White", "Black/White", "Red/White"]
    },
    {
        id: 5,
        name: "Leather Handbag",
        price: 129.99,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "Genuine leather handbag with multiple compartments. This versatile bag features both a shoulder strap and handles for multiple carrying options.",
        inStock: true,
        sizes: ["One Size"],
        colors: ["Brown", "Black", "Tan"]
    },
    {
        id: 6,
        name: "Casual Sneakers",
        price: 89.99,
        category: "men",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        description: "Comfortable sneakers for everyday wear. With cushioned insoles and flexible soles, these shoes provide all-day comfort without sacrificing style.",
        inStock: true,
        sizes: ["7", "8", "9", "10", "11", "12"],
        colors: ["White", "Black", "Navy"]
    },
    {
        id: 7,
        name: "Knit Sweater",
        price: 65.99,
        category: "women",
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=705&q=80",
        description: "Cozy knit sweater perfect for cooler weather. Made from soft, breathable materials that keep you warm without overheating.",
        inStock: true,
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Cream", "Gray", "Navy", "Burgundy"]
    },
    {
        id: 8,
        name: "Formal Trousers",
        price: 75.99,
        category: "men",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
        description: "Tailored formal trousers with a modern fit. Perfect for business settings or special occasions where a polished look is required.",
        inStock: true,
        sizes: ["30", "32", "34", "36", "38", "40"],
        colors: ["Black", "Navy", "Charcoal"]
    }
];

// Shopping cart
let cart = [];

// Wishlist
let wishlist = [];

// DOM elements
const productsGrid = document.getElementById('products-grid');
const cartButton = document.getElementById('cart-button');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartEmpty = document.getElementById('cart-empty');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const cartCountText = document.getElementById('cart-count-text');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const priceFilter = document.getElementById('price-filter');
const sortBy = document.getElementById('sort-by');
const checkoutBtn = document.getElementById('checkout-btn');
const authModal = document.getElementById('auth-modal');
const loginBtn = document.getElementById('login-btn');
const wishlistBtn = document.getElementById('wishlist-btn');
const productModal = document.getElementById('product-modal');
const productModalBody = document.getElementById('product-modal-body');

// Modal close buttons
const modalCloseButtons = document.querySelectorAll('.modal__close');
const modalOverlays = document.querySelectorAll('.modal__overlay');

// Auth modal elements
const authTabs = document.querySelectorAll('.auth-tab');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    setupEventListeners();
    updateCartUI();
});

// Set up event listeners
function setupEventListeners() {
    // Modal functionality
    modalCloseButtons.forEach(button => {
        button.addEventListener('click', closeAllModals);
    });

    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', closeAllModals);
    });

    // Close modals with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });

    // Auth modal
    loginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openModal(authModal);
    });

    // Auth tabs
    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            switchAuthTab(tabName);
        });
    });

    // Auth form submissions
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleLogin();
    });

    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleRegister();
    });

    // Cart functionality
    cartButton.addEventListener('click', function(e) {
        e.preventDefault();
        openModal(cartModal);
    });

    checkoutBtn.addEventListener('click', handleCheckout);

    // Wishlist button
    wishlistBtn.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Wishlist functionality would be implemented here!');
    });

    // Filter and search functionality
    searchInput.addEventListener('input', filterProducts);
    categoryFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('change', filterProducts);
    sortBy.addEventListener('change', filterProducts);
}

// Display products in the grid
function displayProducts(productsToDisplay) {
    productsGrid.innerHTML = '';

    if (productsToDisplay.length === 0) {
        productsGrid.innerHTML = '<p class="no-products">No products found matching your criteria.</p>';
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('role', 'listitem');

        // Check if product is in wishlist
        const isInWishlist = wishlist.includes(product.id);
        const wishlistIcon = isInWishlist ? 'fas fa-heart' : 'far fa-heart';
        const wishlistClass = isInWishlist ? 'wishlist-btn active' : 'wishlist-btn';

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" data-id="${product.id}">
            <button class="${wishlistClass}" data-id="${product.id}" aria-label="${isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}">
                <i class="${wishlistIcon}" aria-hidden="true"></i>
            </button>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    <button class="btn btn--primary add-to-cart" data-id="${product.id}">Add to Cart</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });

    // Add event listeners to the new buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });

    document.querySelectorAll('.wishlist-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = parseInt(this.getAttribute('data-id'));
            toggleWishlist(productId);
        });
    });

    document.querySelectorAll('.product-image').forEach(image => {
        image.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            showProductDetails(productId);
        });
    });
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    updateCartUI();

    // Provide feedback to the user
    showNotification(`${product.name} added to cart!`, 'success');
}

// Toggle product in wishlist
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);

    if (index === -1) {
        wishlist.push(productId);
        showNotification('Product added to wishlist!', 'success');
    } else {
        wishlist.splice(index, 1);
        showNotification('Product removed from wishlist!', 'info');
    }

    // Re-render products to update wishlist icons
    filterProducts();
}

// Update cart UI
function updateCartUI() {
    cartItems.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartItems.style.display = 'none';
    } else {
        cartEmpty.style.display = 'none';
        cartItems.style.display = 'block';

        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.setAttribute('role', 'listitem');

            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p class="item-price">$${item.price.toFixed(2)}</p>
                    <div class="quantity-controls">
                        <button class="quantity-btn" data-id="${item.id}" data-action="decrease" aria-label="Decrease quantity">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" data-id="${item.id}" data-action="increase" aria-label="Increase quantity">+</button>
                    </div>
                </div>
                <button class="remove-btn" data-id="${item.id}" aria-label="Remove item"><i class="fas fa-trash-alt" aria-hidden="true"></i></button>
            `;
            cartItems.appendChild(cartItem);
            total += item.price * item.quantity;
        });

        // Add event listeners for cart item controls
        document.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', handleCartItemQuantity);
        });

        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', handleRemoveItem);
        });
    }

    cartTotal.textContent = `$${total.toFixed(2)}`;
    const itemCount = cart.reduce((count, item) => count + item.quantity, 0);
    cartCount.textContent = itemCount;
    cartCountText.textContent = `(${itemCount})`;
}

// Handle quantity changes in cart
function handleCartItemQuantity(e) {
    const productId = parseInt(e.target.getAttribute('data-id'));
    const action = e.target.getAttribute('data-action');
    const item = cart.find(i => i.id === productId);

    if (item) {
        if (action === 'increase') {
            item.quantity++;
        } else if (action === 'decrease') {
            item.quantity--;
        }

        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
    }

    updateCartUI();
}

// Handle removing item from cart
function handleRemoveItem(e) {
    const productId = parseInt(e.currentTarget.getAttribute('data-id'));
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    showNotification('Item removed from cart', 'info');
}

// Filter products based on search and filter criteria
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const priceRange = priceFilter.value;
    const sortOption = sortBy.value;

    let filteredProducts = products.filter(product => {
        // Search term filter
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        // Category filter
        const matchesCategory = category === 'all' || product.category === category;

        // Price range filter
        let matchesPrice = true;
        if (priceRange !== 'all') {
            if (priceRange === '0-50') {
                matchesPrice = product.price <= 50;
            } else if (priceRange === '50-100') {
                matchesPrice = product.price > 50 && product.price <= 100;
            } else if (priceRange === '100+') {
                matchesPrice = product.price > 100;
            }
        }

        return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort products
    if (sortOption === 'price-low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'newest') {
        // For demonstration, we'll sort by ID (assuming higher IDs are newer)
        filteredProducts.sort((a, b) => b.id - a.id);
    }
    // Default (featured) keeps the original order

    displayProducts(filteredProducts);
}

// Show product details in modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);

    if (!product) return;

    productModalBody.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-modal__image">
        <div class="product-modal__details">
            <h2 class="product-modal__title">${product.name}</h2>
            <p class="product-modal__price">$${product.price.toFixed(2)}</p>
            <p class="product-modal__description">${product.description}</p>
            <div class="product-modal__actions">
                <button class="btn btn--primary add-to-cart-detail" data-id="${product.id}">Add to Cart</button>
                <button class="btn btn-outline wishlist-detail" data-id="${product.id}">Add to Wishlist</button>
            </div>
        </div>
    `;

    // Add event listeners to the buttons in the modal
    productModalBody.querySelector('.add-to-cart-detail').addEventListener('click', function() {
        addToCart(productId);
        closeModal(productModal);
    });

    productModalBody.querySelector('.wishlist-detail').addEventListener('click', function() {
        toggleWishlist(productId);
        closeModal(productModal);
    });

    openModal(productModal);
}

// Handle checkout
function handleCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty. Add some products to checkout!', 'error');
        return;
    }

    showNotification('Proceeding to checkout!', 'success');
    // In a real application, this would navigate to a checkout page
    closeModal(cartModal);
}

// Auth modal functions
function switchAuthTab(tabName) {
    authTabs.forEach(tab => {
        if (tab.getAttribute('data-tab') === tabName) {
            tab.setAttribute('aria-selected', 'true');
            tab.classList.add('auth-tab--active');
        } else {
            tab.setAttribute('aria-selected', 'false');
            tab.classList.remove('auth-tab--active');
        }
    });

    if (tabName === 'login') {
        loginForm.classList.add('auth-form--active');
        registerForm.classList.remove('auth-form--active');
    } else {
        loginForm.classList.remove('auth-form--active');
        registerForm.classList.add('auth-form--active');
    }
}

function handleLogin() {
    // In a real application, this would validate credentials with a server
    showNotification('Login successful!', 'success');
    closeModal(authModal);
}

function handleRegister() {
    // In a real application, this would create a new user account
    showNotification('Account created successfully!', 'success');
    closeModal(authModal);
}

// Modal functions
function openModal(modal) {
    modal.removeAttribute('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        closeModal(modal);
    });
}

// Notification function
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    notification.setAttribute('role', 'alert');

    // Add to page
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}