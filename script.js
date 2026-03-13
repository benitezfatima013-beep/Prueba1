// Sample Product Data
const products = [
    {
        id: 1,
        category: 'laptops',
        brand: 'ASUS',
        name: 'ROG Zephyrus G14',
        price: 1499.99,
        rating: 4.8,
        reviews: 124,
        image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=400',
        description: 'Potente laptop gaming con procesador AMD Ryzen 9, tarjeta gráfica RTX 3060 y pantalla de 144Hz. Perfecta para jugar y crear contenido.',
        specs: [
            'Procesador: AMD Ryzen 9 5900HS',
            'RAM: 16GB DDR4',
            'Almacenamiento: 1TB NVMe SSD',
            'GPU: NVIDIA GeForce RTX 3060 6GB'
        ],
        reviewText: '"Increíble rendimiento en un diseño tan compacto. La batería rinde muy bien." - Carlos M.'
    },
    {
        id: 2,
        category: 'laptops',
        brand: 'Apple',
        name: 'MacBook Pro 16" M2',
        price: 2499.00,
        rating: 4.9,
        reviews: 89,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400',
        description: 'El portátil más potente de Apple para profesionales. Chip M2 Pro, impresionante pantalla Liquid Retina XDR.',
        specs: [
            'Procesador: Apple M2 Pro (12 nucleos)',
            'RAM: 16GB Unificada',
            'Almacenamiento: 512GB SSD',
            'Pantalla: 16.2" Liquid Retina XDR'
        ],
        reviewText: '"Simplemente la mejor herramienta de trabajo que he tenido. La pantalla es hermosa." - Laura Gomez'
    },
    {
        id: 3,
        category: 'componentes',
        brand: 'NVIDIA',
        name: 'GeForce RTX 4080',
        price: 1199.99,
        rating: 4.7,
        reviews: 56,
        image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=400',
        description: 'Gráficos de siguiente generación. Más allá de lo rápido para gamers y creadores.',
        specs: [
            'VRAM: 16GB GDDR6X',
            'Arquitectura: Ada Lovelace',
            'Ray Tracing: 3a Gen',
            'DLSS: Versión 3'
        ],
        reviewText: '"Monstruo de tarjeta. Corre cyberpunk a 4k todo Ultra sin despeinarse." - Juan P.'
    },
    {
        id: 4,
        category: 'componentes',
        brand: 'AMD',
        name: 'Ryzen 9 7950X',
        price: 699.00,
        rating: 4.8,
        reviews: 42,
        image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=400',
        description: 'Rendimiento extremo para jugadores y creadores que lo exigen todo.',
        specs: [
            'Núcleos: 16',
            'Hilos: 32',
            'Frecuencia Base: 4.5 GHz',
            'Socket: AM5'
        ],
        reviewText: '"Ideal para renderizar videos pesados y compilar código en segundos." - Diego F.'
    },
    {
        id: 5,
        category: 'accesorios',
        brand: 'Logitech',
        name: 'MX Master 3S',
        price: 99.99,
        rating: 4.9,
        reviews: 310,
        image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=400',
        description: 'El ratón definitivo para la productividad. Clics silenciosos, desplazamiento MagSpeed ultarrápido.',
        specs: [
            'Sensor: 8000 DPI Óptico',
            'Conectividad: Bluetooth / Logi Bolt',
            'Batería: Hasta 70 días',
            'Rueda: MagSpeed Electromagnética'
        ],
        reviewText: '"Es el mejor mouse para trabajar. Ergonómico y súper preciso." - Ana Ruiz'
    },
    {
        id: 6,
        category: 'accesorios',
        brand: 'Keychron',
        name: 'Teclado Mecánico Q1',
        price: 169.00,
        rating: 4.6,
        reviews: 75,
        image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=400',
        description: 'Teclado customizable premium de aluminio con formato 75%.',
        specs: [
            'Layout: 75%',
            'Material: Aluminio CNC',
            'Switches: Gateron G Pro (Hot-swappable)',
            'RGB: Sí, South-facing'
        ],
        reviewText: '"El sonido y el tacto son de otro nivel comparado con teclados de gaming comerciales." - Pedro S.'
    }
];

// State
let cart = [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

// Cart DOM
const cartBtn = document.getElementById('open-cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartPanel = document.getElementById('cart-panel');
const cartOverlay = document.getElementById('cart-overlay');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalPrice = document.getElementById('cart-total-price');

// Mobile Menu DOM
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinksContainer = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links a');

// Modal DOM
const modalOverlay = document.getElementById('product-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const modalBody = document.getElementById('modal-body-content');


/* =========================================
   Initialization
   ========================================= */
function init() {
    renderProducts(products);
    setupEventListeners();
}

/* =========================================
   Product Rendering
   ========================================= */
function renderProducts(productsToRender) {
    productGrid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}" class="product-img">
                <button class="quick-view-btn" onclick="openProductModal(${product.id})">Vista Rápida</button>
            </div>
            <div class="product-info">
                <span class="product-brand">${product.brand}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    ${getStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toLocaleString('en-US', {minimumFractionDigits: 2})}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})" aria-label="Añadir al carrito">
                        <ion-icon name="add-outline"></ion-icon>
                    </button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

function getStars(rating) {
    let starsHtml = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHtml += '<ion-icon name="star"></ion-icon>';
        } else if (i === fullStars && hasHalfStar) {
            starsHtml += '<ion-icon name="star-half"></ion-icon>';
        } else {
            starsHtml += '<ion-icon name="star-outline"></ion-icon>';
        }
    }
    return starsHtml;
}

/* =========================================
   Filtering
   ========================================= */
function filterProducts(category) {
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

/* =========================================
   Cart Functionality
   ========================================= */
function toggleCart() {
    cartPanel.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    
    // Auto open cart on add
    if (!cartPanel.classList.contains('active')) {
        toggleCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function changeQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
    }
}

function updateCartUI() {
    // Update badge count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Empty state
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Tu carrito está vacío</div>';
        cartTotalPrice.textContent = '$0.00';
        return;
    }

    // Render items
    cartItemsContainer.innerHTML = '';
    let totalPrice = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalPrice += itemTotal;

        const el = document.createElement('div');
        el.className = 'cart-item';
        el.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <div class="cart-item-price">$${item.price.toLocaleString('en-US', {minimumFractionDigits: 2})}</div>
                <div class="cart-item-actions">
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span class="cart-item-qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})"><ion-icon name="trash-outline"></ion-icon></button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(el);
    });

    cartTotalPrice.textContent = `$${totalPrice.toLocaleString('en-US', {minimumFractionDigits: 2})}`;
}

/* =========================================
   Product Modal Functionality
   ========================================= */
window.openProductModal = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const specsList = product.specs.map(spec => `<li>${spec}</li>`).join('');

    modalBody.innerHTML = `
        <div class="product-detail-layout">
            <div class="detail-image-sec">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="detail-info-sec">
                <span class="detail-brand">${product.brand}</span>
                <h2 class="detail-title">${product.name}</h2>
                <div class="product-rating" style="margin-bottom: 0.5rem">
                    ${getStars(product.rating)}
                    <span>(${product.reviews} reseñas)</span>
                </div>
                <div class="detail-price">$${product.price.toLocaleString('en-US', {minimumFractionDigits: 2})}</div>
                
                <p class="detail-desc">${product.description}</p>
                
                <div class="detail-specs">
                    <h4>Especificaciones:</h4>
                    <ul>
                        ${specsList}
                    </ul>
                </div>

                <div class="reviews-preview">
                    <h4>Opiniones Destacadas</h4>
                    <p class="review-item">${product.reviewText}</p>
                </div>

                <div class="detail-actions">
                    <button class="btn btn-primary" onclick="addToCartAndClose(${product.id})">
                        <ion-icon name="cart-outline"></ion-icon> Añadir al carrito
                    </button>
                </div>
            </div>
        </div>
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling bg
}

window.addToCartAndClose = function(productId) {
    closeModal();
    addToCart(productId);
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

/* =========================================
   Event Listeners Setup
   ========================================= */
function setupEventListeners() {
    // Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add to clicked
            e.target.classList.add('active');
            
            const category = e.target.getAttribute('data-filter');
            filterProducts(category);
        });
    });

    // Cart Navigation
    cartBtn.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);

    // Modal
    closeModalBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Mobile Menu
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
        });
    }

    // Nav Links - scrolling and filtering
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Close mobile menu on click
            navLinksContainer.classList.remove('active');

            // Handle product categories to auto-filter and scroll
            if (['#laptops', '#componentes', '#accesorios'].includes(href)) {
                e.preventDefault();
                const category = href.replace('#', '');
                
                // Scroll to products
                document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
                
                // Trigger filter
                const filterBtn = document.querySelector(`.filter-btn[data-filter="${category}"]`);
                if (filterBtn) {
                    filterBtn.click();
                }
            }
        });
    });
}

// Start
init();
