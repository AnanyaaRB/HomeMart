/* =========================================================
   HOMEMART - FURNITURE & HOME DECOR E-COMMERCE
   HTML + CSS + JavaScript + LocalStorage
   Frontend Demo Project
========================================================= */

/* ===================== STORAGE ===================== */

const STORAGE = {
    cart: "homemart_cart",
    wishlist: "homemart_wishlist",
    users: "homemart_users",
    currentUser: "homemart_current_user",
    orders: "homemart_orders",
    newsletter: "homemart_newsletter",
    addresses: "homemart_addresses"
};

function loadData(key, fallback = []) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

/* ===================== PRODUCT DATA ===================== */

const products = [
    {
        id: 1,
        name: "Luna Comfort Sofa",
        category: "Living Room",
        subcategory: "Sofas & Sectionals",
        price: 28999,
        oldPrice: 34999,
        material: "Fabric",
        color: "Beige",
        brand: "HomeMart",
        dimensions: "220 × 90 × 85 cm",
        rating: 4.8,
        reviews: 124,
        tag: "Bestseller",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900",
        description: "A beautifully designed contemporary sofa with soft cushioning, premium upholstery and a sturdy frame. Perfect for relaxing with family."
    },
    {
        id: 2,
        name: "Nordic Coffee Table",
        category: "Living Room",
        subcategory: "Coffee Tables",
        price: 8499,
        oldPrice: 10999,
        material: "Wood",
        color: "Brown",
        brand: "WoodCraft",
        dimensions: "100 × 55 × 42 cm",
        rating: 4.6,
        reviews: 86,
        tag: "Popular",
        image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900",
        description: "A minimal wooden coffee table with a timeless design. Adds warmth and functionality to your living space."
    },
    {
        id: 3,
        name: "Modern TV Console",
        category: "Living Room",
        subcategory: "TV Units",
        price: 12999,
        oldPrice: 15999,
        material: "Engineered Wood",
        color: "White",
        brand: "HomeMart",
        dimensions: "150 × 40 × 50 cm",
        rating: 4.5,
        reviews: 59,
        tag: "New",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
        description: "A sleek entertainment unit with practical storage compartments and a modern finish."
    },
    {
        id: 4,
        name: "Classic Bookshelf",
        category: "Living Room",
        subcategory: "Bookshelves",
        price: 6999,
        oldPrice: 8999,
        material: "Wood",
        color: "Brown",
        brand: "WoodCraft",
        dimensions: "80 × 30 × 180 cm",
        rating: 4.4,
        reviews: 43,
        tag: "",
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900",
        description: "A practical bookshelf that keeps your favourite books and decorative pieces beautifully organized."
    },
    {
        id: 5,
        name: "Velvet Accent Chair",
        category: "Living Room",
        subcategory: "Accent Chairs",
        price: 9999,
        oldPrice: 12999,
        material: "Fabric",
        color: "Green",
        brand: "Urban Living",
        dimensions: "75 × 75 × 85 cm",
        rating: 4.7,
        reviews: 72,
        tag: "Trending",
        image: "https://quillhome.com/cdn/shop/products/H2c94eb99bddd4d2ca516d832f6b3f152L.jpg?v=1669568858&width=800",
        description: "An elegant accent chair with plush velvet upholstery that brings personality to any room."
    },
    {
        id: 6,
        name: "Royal Wooden Bed",
        category: "Bedroom",
        subcategory: "Beds & Headboards",
        price: 32999,
        oldPrice: 38999,
        material: "Wood",
        color: "Brown",
        brand: "WoodCraft",
        dimensions: "190 × 210 × 110 cm",
        rating: 4.9,
        reviews: 138,
        tag: "Bestseller",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900",
        description: "A beautifully crafted bed frame with a strong wooden structure and elegant headboard."
    },
    {
        id: 7,
        name: "Minimal Wardrobe",
        category: "Bedroom",
        subcategory: "Wardrobes",
        price: 21999,
        oldPrice: 25999,
        material: "Engineered Wood",
        color: "White",
        brand: "HomeMart",
        dimensions: "120 × 55 × 200 cm",
        rating: 4.5,
        reviews: 91,
        tag: "",
        image: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=900",
        description: "A spacious wardrobe with a clean design and practical storage for everyday essentials."
    },
    {
        id: 8,
        name: "Bedside Nightstand",
        category: "Bedroom",
        subcategory: "Nightstands",
        price: 4999,
        oldPrice: 6499,
        material: "Wood",
        color: "Brown",
        brand: "WoodCraft",
        dimensions: "45 × 40 × 55 cm",
        rating: 4.4,
        reviews: 38,
        tag: "",
        image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=900",
        description: "A compact bedside table with convenient storage and a warm natural finish."
    },
    {
        id: 9,
        name: "Elegant Bedroom Dresser",
        category: "Bedroom",
        subcategory: "Dressers",
        price: 11499,
        oldPrice: 13999,
        material: "Engineered Wood",
        color: "White",
        brand: "Urban Living",
        dimensions: "100 × 45 × 85 cm",
        rating: 4.6,
        reviews: 47,
        tag: "New",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
        description: "A stylish dresser with generous storage and a refined finish for your bedroom."
    },
    {
        id: 10,
        name: "Cloud Comfort Mattress",
        category: "Bedroom",
        subcategory: "Mattresses",
        price: 13999,
        oldPrice: 16999,
        material: "Foam",
        color: "White",
        brand: "HomeMart",
        dimensions: "180 × 200 × 20 cm",
        rating: 4.8,
        reviews: 105,
        tag: "Popular",
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900",
        description: "A comfortable mattress designed to support restful sleep and everyday relaxation."
    },
    {
        id: 11,
        name: "Oak Dining Table",
        category: "Dining & Kitchen",
        subcategory: "Dining Tables",
        price: 18999,
        oldPrice: 22999,
        material: "Wood",
        color: "Brown",
        brand: "WoodCraft",
        dimensions: "160 × 90 × 75 cm",
        rating: 4.7,
        reviews: 88,
        tag: "Bestseller",
        image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=900",
        description: "A welcoming dining table crafted for memorable family meals and gatherings."
    },
    {
        id: 12,
        name: "Modern Dining Chair",
        category: "Dining & Kitchen",
        subcategory: "Dining Chairs",
        price: 3499,
        oldPrice: 4499,
        material: "Wood",
        color: "Beige",
        brand: "Urban Living",
        dimensions: "45 × 50 × 85 cm",
        rating: 4.5,
        reviews: 63,
        tag: "",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=900",
        description: "A comfortable dining chair with a simple silhouette and supportive seating."
    },
    {
        id: 13,
        name: "Kitchen Island Cabinet",
        category: "Dining & Kitchen",
        subcategory: "Kitchen Islands",
        price: 15999,
        oldPrice: 18999,
        material: "Engineered Wood",
        color: "White",
        brand: "HomeMart",
        dimensions: "120 × 60 × 90 cm",
        rating: 4.3,
        reviews: 29,
        tag: "",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
        description: "A functional kitchen island that adds extra preparation space and organized storage."
    },
    {
        id: 14,
        name: "Designer Bar Stool",
        category: "Dining & Kitchen",
        subcategory: "Bar Stools",
        price: 3999,
        oldPrice: 4999,
        material: "Metal",
        color: "Black",
        brand: "Urban Living",
        dimensions: "40 × 40 × 75 cm",
        rating: 4.4,
        reviews: 35,
        tag: "New",
        image: "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?w=900",
        description: "A modern bar stool with a sturdy frame and comfortable seating."
    },
    {
        id: 15,
        name: "Classic Sideboard",
        category: "Dining & Kitchen",
        subcategory: "Sideboards",
        price: 12999,
        oldPrice: 15999,
        material: "Wood",
        color: "Brown",
        brand: "WoodCraft",
        dimensions: "140 × 45 × 80 cm",
        rating: 4.6,
        reviews: 52,
        tag: "",
        image: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=900",
        description: "A versatile sideboard offering beautiful storage for dining and living spaces."
    },
    {
        id: 16,
        name: "Executive Work Desk",
        category: "Office & Decor",
        subcategory: "Desks & Workstations",
        price: 10999,
        oldPrice: 13999,
        material: "Wood",
        color: "Brown",
        brand: "HomeMart",
        dimensions: "120 × 60 × 75 cm",
        rating: 4.7,
        reviews: 76,
        tag: "Popular",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
        description: "A practical work desk with a clean design for productive home office spaces."
    },
    {
        id: 17,
        name: "Ergonomic Office Chair",
        category: "Office & Decor",
        subcategory: "Office Chairs",
        price: 7999,
        oldPrice: 9999,
        material: "Fabric",
        color: "Black",
        brand: "Urban Living",
        dimensions: "65 × 65 × 115 cm",
        rating: 4.8,
        reviews: 112,
        tag: "Bestseller",
        image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=900",
        description: "An ergonomic chair designed to support comfortable working throughout the day."
    },
    {
        id: 18,
        name: "Soft Living Room Rug",
        category: "Office & Decor",
        subcategory: "Rugs & Carpets",
        price: 2999,
        oldPrice: 3999,
        material: "Fabric",
        color: "Beige",
        brand: "HomeMart",
        dimensions: "150 × 200 cm",
        rating: 4.5,
        reviews: 48,
        tag: "",
        image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=900",
        description: "A soft decorative rug that adds warmth and texture to your favourite room."
    },
    {
        id: 19,
        name: "Modern Table Lamp",
        category: "Office & Decor",
        subcategory: "Lamps & Lighting",
        price: 1999,
        oldPrice: 2799,
        material: "Metal",
        color: "Gold",
        brand: "Urban Living",
        dimensions: "25 × 25 × 45 cm",
        rating: 4.6,
        reviews: 67,
        tag: "New",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900",
        description: "A decorative lamp that creates a warm atmosphere and stylish lighting."
    },
    {
        id: 20,
        name: "Abstract Wall Art",
        category: "Office & Decor",
        subcategory: "Wall Decor",
        price: 2499,
        oldPrice: 3299,
        material: "Canvas",
        color: "Multi",
        brand: "HomeMart",
        dimensions: "60 × 80 cm",
        rating: 4.4,
        reviews: 31,
        tag: "",
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900",
        description: "A beautiful abstract artwork that adds character and creativity to your walls."
    }
];

/* ===================== APP STATE ===================== */

let cart = loadData(STORAGE.cart);
let wishlist = loadData(STORAGE.wishlist);
let users = loadData(STORAGE.users);
let orders = loadData(STORAGE.orders);
let currentUser = loadData(STORAGE.currentUser, null);
let addresses = loadData(STORAGE.addresses);

let activeCategory = "All";
let searchTerm = "";
let activeProduct = null;

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

const formatPrice = amount =>
    "₹" + Number(amount).toLocaleString("en-IN");

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function toast(message) {
    const container = $("#toastContainer");
    if (!container) {
        alert(message);
        return;
    }

    const item = document.createElement("div");
    item.className = "toast";
    item.textContent = message;
    container.appendChild(item);

    setTimeout(() => item.remove(), 3000);
}

function persistAll() {
    saveData(STORAGE.cart, cart);
    saveData(STORAGE.wishlist, wishlist);
    saveData(STORAGE.users, users);
    saveData(STORAGE.orders, orders);
    saveData(STORAGE.currentUser, currentUser);
    saveData(STORAGE.addresses, addresses);
}

/* ===================== PRODUCT DISPLAY ===================== */

function getFilteredProducts() {
    let result = [...products];

    if (activeCategory !== "All") {
        result = result.filter(product =>
            product.category === activeCategory ||
            product.subcategory === activeCategory
        );
    }

    if (searchTerm) {
        result = result.filter(product =>
            `${product.name} ${product.category} ${product.subcategory} ${product.brand}`
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        );
    }

    const material = $("#materialFilter")?.value || "";
    const color = $("#colorFilter")?.value || "";
    const price = $("#priceFilter")?.value || "";

    if (material) {
        result = result.filter(p => p.material === material);
    }

    if (color) {
        result = result.filter(p => p.color === color);
    }

    if (price === "under5000") result = result.filter(p => p.price < 5000);
    if (price === "5000-10000") result = result.filter(p => p.price >= 5000 && p.price <= 10000);
    if (price === "10000-20000") result = result.filter(p => p.price > 10000 && p.price <= 20000);
    if (price === "above20000") result = result.filter(p => p.price > 20000);

    const sort = $("#sortProducts")?.value || "";

    if (sort === "low-high") result.sort((a, b) => a.price - b.price);
    if (sort === "high-low") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name));

    return result;
}

function renderProducts() {
    const grid = $("#productGrid");
    const empty = $("#productEmpty");

    if (!grid) return;

    const filtered = getFilteredProducts();

    grid.innerHTML = filtered.map(product => `
        <article class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy"
                     onerror="this.src='https://placehold.co/600x450/f5ede6/8b6b4a?text=HomeMart'">
                ${product.tag ? `<span class="product-badge">${escapeHTML(product.tag)}</span>` : ""}
                <button class="wishlist-toggle ${wishlist.includes(product.id) ? "active" : ""}"
                        data-wishlist="${product.id}" aria-label="Add to wishlist">
                    <i class="${wishlist.includes(product.id) ? "fas" : "far"} fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <p class="product-category">${escapeHTML(product.subcategory)}</p>
                <h3>${escapeHTML(product.name)}</h3>
                <div class="product-rating">
                    <span>★ ${product.rating}</span>
                    <small>(${product.reviews} reviews)</small>
                </div>
                <div class="product-price">
                    <strong>${formatPrice(product.price)}</strong>
                    <del>${formatPrice(product.oldPrice)}</del>
                </div>
                <div class="product-actions">
                    <button class="btn btn-outline" data-details="${product.id}">View Details</button>
                    <button class="btn btn-primary" data-add="${product.id}">
                        <i class="fas fa-shopping-bag"></i> Add
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    if (empty) empty.style.display = filtered.length ? "none" : "block";
}

/* ===================== CATEGORY FILTERS ===================== */

function setCategory(category) {
    activeCategory = category;

    $$(".category-card").forEach(card => {
        card.classList.toggle(
            "active",
            card.dataset.category === category
        );
    });

    $$("#productTabs button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === category
        );
    });

    renderProducts();

    $("#products")?.scrollIntoView({ behavior: "smooth" });
}

$$(".category-card").forEach(card => {
    card.addEventListener("click", () => {
        setCategory(card.dataset.category);
    });
});

$$("#productTabs button").forEach(button => {
    button.addEventListener("click", () => {
        setCategory(button.dataset.category);
    });
});

["materialFilter", "colorFilter", "priceFilter", "sortProducts"].forEach(id => {
    $("#" + id)?.addEventListener("change", renderProducts);
});

$("#clearFilters")?.addEventListener("click", () => {
    ["materialFilter", "colorFilter", "priceFilter"].forEach(id => {
        if ($("#" + id)) $("#" + id).value = "";
    });

    activeCategory = "All";
    searchTerm = "";

    if ($("#globalSearch")) $("#globalSearch").value = "";

    $$(".category-card").forEach(card => card.classList.remove("active"));
    $$("#productTabs button").forEach(button => button.classList.remove("active"));

    renderProducts();
    toast("Filters cleared!");
});

/* ===================== SEARCH ===================== */

$("#globalSearch")?.addEventListener("input", event => {
    searchTerm = event.target.value.trim();
    activeCategory = "All";
    renderProducts();
});

$("#searchToggle")?.addEventListener("click", () => {
    const search = $("#globalSearch");
    if (!search) return;

    search.classList.toggle("show");
    search.focus();
});

/* ===================== CART ===================== */

function addToCart(id) {
    const product = products.find(p => p.id === Number(id));
    if (!product) return;

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id: product.id, quantity: 1 });
    }

    saveData(STORAGE.cart, cart);
    renderCart();
    toast(`${product.name} added to cart!`);
}

function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === Number(id));
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== Number(id));
    }

    saveData(STORAGE.cart, cart);
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== Number(id));
    saveData(STORAGE.cart, cart);
    renderCart();
    toast("Item removed from cart.");
}

function getCartTotal() {
    return cart.reduce((total, item) => {
        const product = products.find(p => p.id === item.id);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);
}

function renderCart() {
    const container = $("#cartItems");
    const subtotal = getCartTotal();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    if ($("#cartCount")) $("#cartCount").textContent = count;
    if ($("#cartSubtotal")) $("#cartSubtotal").textContent = formatPrice(subtotal);
    if ($("#checkoutTotal")) $("#checkoutTotal").textContent = formatPrice(subtotal);

    if (!container) return;

    if (!cart.length) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-bag"></i>
                <h3>Your cart is empty</h3>
                <p>Discover something beautiful for your home.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return "";

        return `
            <div class="cart-item">
                <img src="${product.image}" alt="${escapeHTML(product.name)}">
                <div class="cart-item-info">
                    <h4>${escapeHTML(product.name)}</h4>
                    <strong>${formatPrice(product.price)}</strong>
                    <div class="quantity-control">
                        <button data-qty="${product.id}" data-change="-1">−</button>
                        <span>${item.quantity}</span>
                        <button data-qty="${product.id}" data-change="1">+</button>
                    </div>
                    <button class="remove-item" data-remove="${product.id}">Remove</button>
                </div>
            </div>
        `;
    }).join("");
}

function openCart() {
    $("#cartDrawer")?.classList.add("active");
    $("#cartOverlay")?.classList.add("active");
}

function closeCart() {
    $("#cartDrawer")?.classList.remove("active");
    $("#cartOverlay")?.classList.remove("active");
}

$("#cartBtn")?.addEventListener("click", openCart);
$("#closeCart")?.addEventListener("click", closeCart);
$("#cartOverlay")?.addEventListener("click", closeCart);
$("#continueShopping")?.addEventListener("click", closeCart);

/* ===================== WISHLIST ===================== */

function toggleWishlist(id) {
    id = Number(id);

    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        toast("Removed from wishlist.");
    } else {
        wishlist.push(id);
        toast("Added to wishlist!");
    }

    saveData(STORAGE.wishlist, wishlist);
    renderProducts();
    renderWishlist();
}

function renderWishlist() {
    const container = $("#wishlistItems");
    if (!container) return;

    const items = products.filter(p => wishlist.includes(p.id));

    if ($("#wishlistCount")) {
        $("#wishlistCount").textContent = wishlist.length;
    }

    if (!items.length) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="far fa-heart"></i>
                <h3>Your wishlist is empty</h3>
                <p>Save your favourite furniture here.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = items.map(product => `
        <div class="wishlist-item">
            <img src="${product.image}" alt="${escapeHTML(product.name)}">
            <div>
                <h4>${escapeHTML(product.name)}</h4>
                <strong>${formatPrice(product.price)}</strong>
                <div>
                    <button class="btn btn-primary" data-add="${product.id}">Add to Cart</button>
                    <button class="btn btn-outline" data-wish-remove="${product.id}">Remove</button>
                </div>
            </div>
        </div>
    `).join("");
}

$("#wishlistBtn")?.addEventListener("click", () => {
    renderWishlist();
    $("#wishlistModal")?.classList.add("active");
});

$("#closeWishlist")?.addEventListener("click", () => {
    $("#wishlistModal")?.classList.remove("active");
});

/* ===================== PRODUCT DETAILS ===================== */

function openProductDetails(id) {
    const product = products.find(p => p.id === Number(id));
    if (!product) return;

    activeProduct = product;

    const container = $("#productDetailContent");
    if (!container) return;

    const related = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 3);

    container.innerHTML = `
        <div class="product-detail-layout">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${escapeHTML(product.name)}">
            </div>
            <div class="product-detail-info">
                <p class="product-category">${escapeHTML(product.category)} / ${escapeHTML(product.subcategory)}</p>
                <h2>${escapeHTML(product.name)}</h2>
                <div class="product-rating">★ ${product.rating} <small>(${product.reviews} customer reviews)</small></div>
                <h3>${formatPrice(product.price)}
                    <del>${formatPrice(product.oldPrice)}</del>
                </h3>
                <p>${escapeHTML(product.description)}</p>
                <p><strong>Material:</strong> ${escapeHTML(product.material)}</p>
                <p><strong>Color:</strong> ${escapeHTML(product.color)}</p>
                <p><strong>Brand:</strong> ${escapeHTML(product.brand)}</p>
                <p><strong>Dimensions:</strong> ${escapeHTML(product.dimensions)}</p>
                <button class="btn btn-primary" data-add="${product.id}">
                    <i class="fas fa-shopping-bag"></i> Add to Cart
                </button>
                <button class="btn btn-outline" data-wishlist="${product.id}">
                    <i class="far fa-heart"></i> Wishlist
                </button>
            </div>
        </div>

        <div class="related-products">
            <h3>You may also like</h3>
            <div class="related-product-list">
                ${related.map(item => `
                    <div class="related-product">
                        <img src="${item.image}" alt="${escapeHTML(item.name)}">
                        <h4>${escapeHTML(item.name)}</h4>
                        <p>${formatPrice(item.price)}</p>
                        <button class="btn btn-outline" data-details="${item.id}">View</button>
                    </div>
                `).join("")}
            </div>
        </div>
    `;

    $("#productModal")?.classList.add("active");
}

$("#closeProductModal")?.addEventListener("click", () => {
    $("#productModal")?.classList.remove("active");
});

/* ===================== REGISTER & LOGIN ===================== */

function showAuth(tab = "login") {
    const modal = $("#authModal");
    const loginForm = $("#loginForm");
    const registerForm = $("#registerForm");

    modal?.classList.add("active");

    if (loginForm) {
        loginForm.hidden = tab !== "login";
        loginForm.style.display = tab === "login" ? "block" : "none";
    }

    if (registerForm) {
        registerForm.hidden = tab !== "register";
        registerForm.style.display = tab === "register" ? "block" : "none";
    }

    $$(".auth-tab").forEach(button => {
        button.classList.toggle("active", button.dataset.auth === tab);
    });
}

// Open the account area or show the login form.
$("#accountBtn")?.addEventListener("click", () => {
    if (currentUser) {
        renderAccount();
        $("#accountModal")?.classList.add("active");
    } else {
        showAuth("login");
    }
});

// Switch between the Login and Register tabs.
$$(".auth-tab").forEach(button => {
    button.addEventListener("click", () => showAuth(button.dataset.auth));
});

// Switch using the links below each form.
$$("[data-switch-auth]").forEach(button => {
    button.addEventListener("click", () => showAuth(button.dataset.switchAuth));
});

$("#closeAuth")?.addEventListener("click", () => {
    $("#authModal")?.classList.remove("active");
});

// Register a new account and automatically sign the user in.
$("#registerForm")?.addEventListener("submit", event => {
    event.preventDefault();

    const name = $("#registerName")?.value.trim();
    const email = $("#registerEmail")?.value.trim().toLowerCase();
    const password = $("#registerPassword")?.value;

    if (!name || !email || !password) {
        toast("Please complete all registration fields.");
        return;
    }

    if (password.length < 6) {
        toast("Password must contain at least 6 characters.");
        return;
    }

    // Reload saved users in case the browser storage changed.
    users = loadData(STORAGE.users, []);

    if (users.some(user => String(user.email).toLowerCase() === email)) {
        toast("This email is already registered. Please login.");
        showAuth("login");
        if ($("#loginEmail")) $("#loginEmail").value = email;
        return;
    }

    const newUser = { name, email, password };
    users.push(newUser);
    currentUser = { name, email };

    saveData(STORAGE.users, users);
    saveData(STORAGE.currentUser, currentUser);

    event.target.reset();
    $("#authModal")?.classList.remove("active");
    updateAccountButton();
    toast("Account created successfully! Welcome to HomeMart.");
});

// Sign in using an account previously registered in this browser.
$("#loginForm")?.addEventListener("submit", event => {
    event.preventDefault();

    const email = $("#loginEmail")?.value.trim().toLowerCase();
    const password = $("#loginPassword")?.value;

    if (!email || !password) {
        toast("Please enter your email and password.");
        return;
    }

    users = loadData(STORAGE.users, []);

    const user = users.find(item =>
        String(item.email).toLowerCase() === email && item.password === password
    );

    if (!user) {
        toast("Invalid email or password. Please register first.");
        return;
    }

    currentUser = { name: user.name, email: user.email };
    saveData(STORAGE.currentUser, currentUser);

    event.target.reset();
    $("#authModal")?.classList.remove("active");
    updateAccountButton();
    toast(`Welcome back, ${user.name}!`);
});

function updateAccountButton() {
    const button = $("#accountBtn");
    if (!button) return;

    button.title = currentUser
        ? `Logged in as ${currentUser.name}`
        : "My Account";
}

/* ===================== CHECKOUT ===================== */

$("#checkoutBtn")?.addEventListener("click", () => {
    if (!cart.length) {
        toast("Your cart is empty!");
        return;
    }

    closeCart();

    if (!currentUser) {
        showAuth("login");
        toast("Please login before checkout.");
        return;
    }

    $("#checkoutTotal").textContent = formatPrice(getCartTotal());
    $("#checkoutModal")?.classList.add("active");
});

$("#closeCheckout")?.addEventListener("click", () => {
    $("#checkoutModal")?.classList.remove("active");
});

function setMinimumDeliveryDate() {
    const input = $("#deliveryDate");
    if (!input) return;

    const date = new Date();
    date.setDate(date.getDate() + 3);

    const minimum = date.toISOString().split("T")[0];
    input.min = minimum;
    input.value = minimum;
}

setMinimumDeliveryDate();

$("#checkoutForm")?.addEventListener("submit", event => {
    event.preventDefault();

    if (!currentUser) {
        toast("Please login first.");
        return;
    }

    if (!cart.length) {
        toast("Your cart is empty!");
        return;
    }

    const name = $("#shippingName")?.value.trim();
    const phone = $("#shippingPhone")?.value.trim();
    const address = $("#shippingAddress")?.value.trim();
    const city = $("#shippingCity")?.value.trim();
    const pincode = $("#shippingPincode")?.value.trim();
    const deliveryDate = $("#deliveryDate")?.value;

    if (!name || !phone || !address || !city || !pincode || !deliveryDate) {
        toast("Please fill in all delivery details.");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        toast("Enter a valid 10-digit phone number.");
        return;
    }

    if (!/^[0-9]{6}$/.test(pincode)) {
        toast("Enter a valid 6-digit PIN code.");
        return;
    }

    const payment = $("input[name='payment']:checked")?.value || "Cash on Delivery";

    const orderItems = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        return {
            id: item.id,
            name: product?.name || "Product",
            price: product?.price || 0,
            quantity: item.quantity
        };
    });

    const order = {
        id: "HM" + Date.now().toString().slice(-8),
        email: currentUser.email,
        customer: name,
        phone,
        address,
        city,
        pincode,
        deliveryDate,
        payment,
        items: orderItems,
        total: getCartTotal(),
        status: "Order Placed",
        date: new Date().toLocaleDateString("en-IN")
    };

    orders.push(order);
    addresses.push({
        email: currentUser.email,
        name,
        phone,
        address,
        city,
        pincode
    });

    cart = [];

    persistAll();
    renderCart();

    $("#checkoutModal")?.classList.remove("active");
    event.target.reset();
    setMinimumDeliveryDate();

    toast(`Order placed successfully! ID: ${order.id}`);

    alert(
        `Thank you for shopping with HomeMart!\n\n` +
        `Order ID: ${order.id}\n` +
        `Total: ${formatPrice(order.total)}\n` +
        `Payment: ${order.payment}\n` +
        `Expected delivery: ${order.deliveryDate}\n\n` +
        `This is a simulated frontend order. No real payment was processed.`
    );
});

/* ===================== USER ACCOUNT ===================== */

function renderAccount() {
    const container = $("#accountContent");
    if (!container || !currentUser) return;

    const userOrders = orders.filter(order =>
        order.email === currentUser.email
    );

    const userAddresses = addresses.filter(address =>
        address.email === currentUser.email
    );

    container.innerHTML = `
        <div class="account-profile">
            <h2>Welcome, ${escapeHTML(currentUser.name)}!</h2>
            <p>${escapeHTML(currentUser.email)}</p>
        </div>

        <h3>Order History</h3>

        ${userOrders.length ? userOrders.map(order => `
            <div class="account-order">
                <strong>Order #${order.id}</strong>
                <p>Date: ${escapeHTML(order.date)}</p>
                <p>Total: ${formatPrice(order.total)}</p>
                <p>Status: ${escapeHTML(order.status)}</p>
                <button class="btn btn-outline" data-track-order="${order.id}">Track Order</button>
            </div>
        `).join("") : "<p>No orders yet. Start shopping!</p>"}

        <h3>Saved Addresses</h3>

        ${userAddresses.length ? userAddresses.map(address => `
            <div class="saved-address">
                <strong>${escapeHTML(address.name)}</strong>
                <p>${escapeHTML(address.address)}, ${escapeHTML(address.city)} - ${escapeHTML(address.pincode)}</p>
                <p>Phone: ${escapeHTML(address.phone)}</p>
            </div>
        `).join("") : "<p>No saved addresses yet.</p>"}

        <button class="btn btn-outline" id="logoutBtn">
            <i class="fas fa-sign-out-alt"></i> Logout
        </button>
    `;
}

$("#closeAccount")?.addEventListener("click", () => {
    $("#accountModal")?.classList.remove("active");
});

$("#accountContent")?.addEventListener("click", event => {
    if (event.target.closest("#logoutBtn")) {
        currentUser = null;
        saveData(STORAGE.currentUser, null);

        $("#accountModal")?.classList.remove("active");
        updateAccountButton();
        toast("You have logged out.");
    }
});

/* ===================== ORDER TRACKING ===================== */

$("#trackOrderBtn")?.addEventListener("click", () => {
    $("#trackingModal")?.classList.add("active");
});

$("#closeTracking")?.addEventListener("click", () => {
    $("#trackingModal")?.classList.remove("active");
});

$("#trackingForm")?.addEventListener("submit", event => {
    event.preventDefault();

    const orderId = $("#trackingOrderId")?.value.trim().toUpperCase();
    const order = orders.find(o => o.id.toUpperCase() === orderId);

    const result = $("#trackingResult");
    if (!result) return;

    if (!order) {
        result.innerHTML = `<p class="error-message">No order found. Please check your order ID.</p>`;
        return;
    }

    const stages = [
        "Order Placed",
        "Processing",
        "Shipped",
        "Out for Delivery",
        "Delivered"
    ];

    const currentStage = stages.indexOf(order.status);

    result.innerHTML = `
        <div class="tracking-details">
            <h3>Order ${escapeHTML(order.id)}</h3>
            <p><strong>Customer:</strong> ${escapeHTML(order.customer)}</p>
            <p><strong>Total:</strong> ${formatPrice(order.total)}</p>
            <p><strong>Expected delivery:</strong> ${escapeHTML(order.deliveryDate)}</p>
            <h4>Order Progress</h4>
            <div class="tracking-timeline">
                ${stages.map((stage, index) => `
                    <div class="tracking-stage ${index <= currentStage ? "completed" : ""}">
                        <span>${index <= currentStage ? "✓" : index + 1}</span>
                        <p>${stage}</p>
                    </div>
                `).join("")}
            </div>
            <p class="demo-note">Demo tracking: order progress is simulated.</p>
        </div>
    `;
});

/* ===================== ROOM DESIGN STUDIO ===================== */

const roomImages = {
    living: {
        modern: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
        classic: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
        minimal: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=1200"
    },
    bedroom: {
        modern: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200",
        classic: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200",
        minimal: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200"
    },
    dining: {
        modern: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1200",
        classic: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
        minimal: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=1200"
    }
};

let selectedRoom = "living";
let selectedStyle = "modern";

function updateRoomPreview() {
    const image = $("#roomImage");
    if (!image) return;

    image.src = roomImages[selectedRoom][selectedStyle];
}

$$("[data-room]").forEach(button => {
    button.addEventListener("click", () => {
        selectedRoom = button.dataset.room;

        $$("[data-room]").forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        updateRoomPreview();
    });
});

$$("[data-style]").forEach(button => {
    button.addEventListener("click", () => {
        selectedStyle = button.dataset.style;

        $$("[data-style]").forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        updateRoomPreview();
    });
});

/* ===================== TESTIMONIAL CAROUSEL ===================== */

const testimonials = [
    {
        text: "The sofa is beautiful and incredibly comfortable. HomeMart made furnishing our living room easy!",
        name: "Priya Sharma",
        location: "Chennai"
    },
    {
        text: "Excellent quality and elegant designs. My new dining table looks amazing in our home.",
        name: "Rahul Kumar",
        location: "Coimbatore"
    },
    {
        text: "The furniture collection is wonderful. The entire shopping experience was smooth and simple.",
        name: "Meera Nair",
        location: "Bengaluru"
    }
];

let testimonialIndex = 0;

function renderTestimonial() {
    const item = testimonials[testimonialIndex];

    if ($("#testimonialText")) $("#testimonialText").textContent = item.text;
    if ($("#testimonialName")) $("#testimonialName").textContent = item.name;
    if ($("#testimonialLocation")) $("#testimonialLocation").textContent = item.location;

    const dots = $("#testimonialDots");

    if (dots) {
        dots.innerHTML = testimonials.map((_, index) => `
            <button class="testimonial-dot ${index === testimonialIndex ? "active" : ""}"
                    data-testimonial="${index}" aria-label="Testimonial ${index + 1}">
            </button>
        `).join("");
    }
}

$("#testimonialPrev")?.addEventListener("click", () => {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonial();
});

$("#testimonialNext")?.addEventListener("click", () => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    renderTestimonial();
});

$("#testimonialDots")?.addEventListener("click", event => {
    const button = event.target.closest("[data-testimonial]");
    if (!button) return;

    testimonialIndex = Number(button.dataset.testimonial);
    renderTestimonial();
});

/* ===================== NEWSLETTER ===================== */

$("#newsletterForm")?.addEventListener("submit", event => {
    event.preventDefault();

    const email = $("#newsletterEmail")?.value.trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        toast("Please enter a valid email address.");
        return;
    }

    const subscribers = loadData(STORAGE.newsletter);

    if (subscribers.includes(email)) {
        toast("You are already subscribed!");
        return;
    }

    subscribers.push(email);
    saveData(STORAGE.newsletter, subscribers);

    event.target.reset();
    toast("Thank you for subscribing!");
});

/* ===================== NAVIGATION ===================== */

$("#menuToggle")?.addEventListener("click", () => {
    $("#mainNav")?.classList.toggle("active");
    $("#sidebar")?.classList.toggle("active");
});

$$(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        $("#mainNav")?.classList.remove("active");
        $("#sidebar")?.classList.remove("active");
    });
});

/* ===================== BACK TO TOP ===================== */

window.addEventListener("scroll", () => {
    const button = $("#backToTop");
    if (button) {
        button.classList.toggle("show", window.scrollY > 400);
    }

    const sections = $$("section[id]");
    let current = "";

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
            current = section.id;
        }
    });

    $$(".nav-link").forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${current}`
        );
    });
});

$("#backToTop")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===================== SCROLL REVEAL ===================== */

function revealElements() {
    const elements = $$(".reveal");

    elements.forEach(element => {
        const position = element.getBoundingClientRect().top;

        if (position < window.innerHeight - 80) {
            element.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", revealElements);

/* ===================== GLOBAL CLICK HANDLER ===================== */

document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    if (addButton) {
        addToCart(addButton.dataset.add);
        return;
    }

    const detailsButton = event.target.closest("[data-details]");
    if (detailsButton) {
        openProductDetails(detailsButton.dataset.details);
        return;
    }

    const wishlistButton = event.target.closest("[data-wishlist]");
    if (wishlistButton) {
        toggleWishlist(wishlistButton.dataset.wishlist);
        return;
    }

    const removeWishlist = event.target.closest("[data-wish-remove]");
    if (removeWishlist) {
        toggleWishlist(removeWishlist.dataset.wishRemove);
        return;
    }

    const quantityButton = event.target.closest("[data-qty]");
    if (quantityButton) {
        changeQuantity(
            quantityButton.dataset.qty,
            Number(quantityButton.dataset.change)
        );
        return;
    }

    const removeButton = event.target.closest("[data-remove]");
    if (removeButton) {
        removeFromCart(removeButton.dataset.remove);
        return;
    }

    const trackButton = event.target.closest("[data-track-order]");
    if (trackButton) {
        $("#accountModal")?.classList.remove("active");
        $("#trackingModal")?.classList.add("active");

        if ($("#trackingOrderId")) {
            $("#trackingOrderId").value = trackButton.dataset.trackOrder;
        }

        $("#trackingForm")?.dispatchEvent(
            new Event("submit", { bubbles: true, cancelable: true })
        );
    }
});

/* ===================== MODAL BACKDROP CLOSING ===================== */

[
    "productModal",
    "wishlistModal",
    "authModal",
    "checkoutModal",
    "accountModal",
    "trackingModal"
].forEach(id => {
    const modal = $("#" + id);

    modal?.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.remove("active");
        }
    });
});

/* ===================== INITIALIZATION ===================== */

function initializeHomeMart() {
    renderProducts();
    renderCart();
    renderWishlist();
    renderTestimonial();
    updateAccountButton();
    updateRoomPreview();
    revealElements();

    const year = $("#currentYear");
    if (year) year.textContent = new Date().getFullYear();

    console.log("HomeMart initialized successfully!");
    console.log("Products loaded:", products.length);
}

document.addEventListener("DOMContentLoaded", initializeHomeMart);
