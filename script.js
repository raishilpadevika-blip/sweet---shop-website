// Data
const products = [
    {
        id: 1,
        name: "Noir Signature Truffles",
        category: "truffles",
        price: 32.00,
        image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?q=80&w=800&auto=format&fit=crop",
        description: "Decadent dark chocolate truffles infused with a hint of Madagascar vanilla bean. Our signature recipe that started it all.",
        featured: true
    },
    {
        id: 2,
        name: "Raspberry Rose Macarons",
        category: "macarons",
        price: 24.00,
        image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=800&auto=format&fit=crop",
        description: "Delicate Parisian macarons with a vibrant raspberry and rosewater ganache filling. Perfectly balanced sweet and tart.",
        featured: true
    },
    {
        id: 3,
        name: "Madagascar 72% Dark Bar",
        category: "bars",
        price: 12.00,
        image: "https://images.unsplash.com/photo-1623624838382-b7ce56784400?q=80&w=800&auto=format&fit=crop",
        description: "Single-origin chocolate bar with notes of red berries and toasted almonds. A pure expression of fine cacao.",
        featured: true
    },
    {
        id: 4,
        name: "Golden Salted Caramel Truffles",
        category: "truffles",
        price: 34.00,
        image: "https://images.unsplash.com/photo-1614088998851-f761ab09117c?q=80&w=800&auto=format&fit=crop",
        description: "Liquid salted caramel encased in a dark chocolate shell and dusted with edible gold leaf.",
        featured: false
    },
    {
        id: 5,
        name: "Pistachio Macarons",
        category: "macarons",
        price: 24.00,
        image: "https://images.unsplash.com/photo-1571115177098-24decf1130d2?q=80&w=800&auto=format&fit=crop",
        description: "Light and airy almond shells with a creamy Sicilian pistachio filling.",
        featured: false
    },
    {
        id: 6,
        name: "Sea Salt Hazelnut Bar",
        category: "bars",
        price: 14.00,
        image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?q=80&w=800&auto=format&fit=crop",
        description: "Rich dark chocolate studded with roasted hazelnuts and flakes of sea salt.",
        featured: false
    }
];

// Initialize icons
lucide.createIcons();

const views = document.querySelectorAll('.view');
const navLinksAnchors = document.querySelectorAll('.nav-links a');

function navigateTo(route, dataId = null) {
    views.forEach(view => view.classList.remove('active'));
    navLinksAnchors.forEach(link => {
        if(link.dataset.route === route) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    const targetView = document.getElementById(`view-${route}`);
    if(targetView) {
        targetView.classList.add('active');
        window.scrollTo(0, 0);
    }

    if(route === 'home') renderFeatured();
    else if(route === 'shop') renderShop();
    else if(route === 'details' && dataId) renderDetails(dataId);
}

document.body.addEventListener('click', (e) => {
    let target = e.target;
    if(target.closest('.logo')) target = target.closest('.logo');
    else if(target.closest('.nav-links a')) target = target.closest('.nav-links a');
    
    if(target && target.matches('[data-route]')) {
        e.preventDefault();
        navigateTo(target.dataset.route, target.dataset.id);
        return;
    }
    
    const detailsBtn = e.target.closest('[data-route="details"]');
    if(detailsBtn) {
        e.preventDefault();
        navigateTo('details', parseInt(detailsBtn.dataset.id));
    }
});

function createProductCard(product) {
    return `
        <div class="product-card" data-route="details" data-id="${product.id}" style="cursor:pointer;">
            <div style="overflow:hidden">
                 <img src="${product.image}" alt="${product.name}" class="product-img">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="btn btn-outline" data-route="details" data-id="${product.id}">View Details</button>
            </div>
        </div>
    `;
}

function renderFeatured() {
    const container = document.getElementById('featured-products');
    if(!container) return;
    container.innerHTML = products.filter(p => p.featured).map(createProductCard).join('');
}

function renderShop(filter = 'all') {
    const container = document.getElementById('all-products');
    if(!container) return;
    
    let filteredProducts = filter === 'all' ? products : products.filter(p => p.category === filter);
    container.style.opacity = 0;
    setTimeout(() => {
        container.innerHTML = filteredProducts.map(createProductCard).join('');
        container.style.transition = 'opacity 0.4s ease';
        container.style.opacity = 1;
    }, 200);
}

const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderShop(e.target.dataset.filter);
    });
});

function renderDetails(id) {
    const container = document.getElementById('product-details-content');
    if(!container) return;
    
    const product = products.find(p => p.id === id);
    if(!product) return;
    
    container.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="detail-img">
        <div class="detail-info">
            <h2 class="detail-title">${product.name}</h2>
            <p class="detail-price">$${product.price.toFixed(2)}</p>
            <p class="detail-desc">${product.description}</p>
            <div style="margin-bottom: 2rem;">
                <label style="display:block; margin-bottom: 0.5rem; color: var(--text-secondary);">Quantity</label>
                <input type="number" value="1" min="1" max="10" style="width: 80px; padding: 10px; background: var(--bg-card); color: white; border: 1px solid var(--border-color); border-radius: 4px; font-size: 1.1rem; text-align:center;">
            </div>
            <button class="btn btn-primary" style="margin-bottom: 1rem;" onclick="updateCart()">Add to Cart</button>
            <button class="btn btn-outline" data-route="shop">Continue Shopping</button>
        </div>
    `;
}

function updateCart() {
    const count = document.querySelector('.cart-count');
    count.textContent = parseInt(count.textContent) + 1;
    alert('Added to cart!');
}

document.addEventListener('DOMContentLoaded', () => {
    renderFeatured();
    const form = document.querySelector('.contact-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            form.reset();
        });
    }
});
