// Vastuni E-commerce Website JavaScript

// Global variables for cart and wishlist
let cart = [];
let wishlist = [];
let isSignedIn = false;

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Initialize website functionality
function initializeWebsite() {
    setupSearchFunctionality();
    setupNavigationInteractions();
    setupProductInteractions();
    setupCartFunctionality();
    setupWishlistFunctionality();
    setupUserAuthentication();
    setupScrollEffects();
    setupFormValidation();
    addLoadingAnimations();
    setupMobileResponsiveness();
}

// Search Functionality
function setupSearchFunctionality() {
    const searchInput = document.querySelector('.search-input');
    const searchIcon = document.querySelector('.search-icon');
    
    if (searchInput) {
        // Search on Enter key
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
        
        // Search suggestions
        searchInput.addEventListener('input', function() {
            if (this.value.length > 2) {
                showSearchSuggestions(this.value);
            } else {
                hideSearchSuggestions();
            }
        });
    }
    
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            const query = searchInput.value;
            if (query) {
                performSearch(query);
            }
        });
    }
}

function performSearch(query) {
    // Simulate search functionality
    showNotification(`Searching for: ${query}`);
    
    // In a real application, this would make an API call
    setTimeout(() => {
        const results = mockSearchResults(query);
        displaySearchResults(results);
    }, 500);
}

function mockSearchResults(query) {
    const mockProducts = [
        { name: 'Casual Shirt', price: '₹599', image: 'men.jpeg' },
        { name: 'Women Saree', price: '₹1299', image: 'saree.jpg' },
        { name: 'Sports Shoes', price: '₹899', image: 'shoe.jpg' },
        { name: 'Laptop', price: '₹45000', image: 'laptop.jpg' },
        { name: 'Watch', price: '₹2499', image: 'watch.jpg' }
    ];
    
    return mockProducts.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase())
    );
}

function showSearchSuggestions(query) {
    const suggestions = ['Shirts', 'Shoes', 'Laptops', 'Watches', 'Sarees', 'Electronics'];
    const filteredSuggestions = suggestions.filter(s => 
        s.toLowerCase().includes(query.toLowerCase())
    );
    
    // Create suggestions dropdown
    let dropdown = document.querySelector('.search-suggestions');
    if (!dropdown) {
        dropdown = document.createElement('div');
        dropdown.className = 'search-suggestions';
        dropdown.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border: 1px solid #ddd;
            border-radius: 5px;
            max-height: 200px;
            overflow-y: auto;
            z-index: 1000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        `;
        document.querySelector('.nav-search').style.position = 'relative';
        document.querySelector('.nav-search').appendChild(dropdown);
    }
    
    dropdown.innerHTML = filteredSuggestions.map(suggestion => 
        `<div class="suggestion-item" style="padding: 10px; cursor: pointer; border-bottom: 1px solid #eee;">
            ${suggestion}
        </div>`
    ).join('');
    
    // Add click events to suggestions
    dropdown.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelector('.search-input').value = this.textContent;
            hideSearchSuggestions();
            performSearch(this.textContent);
        });
    });
}

function hideSearchSuggestions() {
    const dropdown = document.querySelector('.search-suggestions');
    if (dropdown) {
        dropdown.remove();
    }
}

// Navigation and Menu Interactions
function setupNavigationInteractions() {
    // Panel options hover effects
    const panelLinks = document.querySelectorAll('.panel-opt a');
    panelLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.transition = 'all 0.3s ease';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.textContent;
            showNotification(`Browsing ${category} category`);
            filterProductsByCategory(category);
        });
    });
    
    // Logo click
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            showNotification('Welcome to Vastuni!');
        });
    }
}

function filterProductsByCategory(category) {
    // Simulate category filtering
    const products = document.querySelectorAll('.product-box, .product-card');
    products.forEach(product => {
        product.style.opacity = '0.5';
        setTimeout(() => {
            product.style.opacity = '1';
        }, 300);
    });
}

// Product Interactions
function setupProductInteractions() {
    // Add to cart buttons for all products
    const productContainers = document.querySelectorAll('.product-box, .product-card, .circle-wrapper');
    
    productContainers.forEach(container => {
        // Add hover effects
        container.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'all 0.3s ease';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
        });
        
        container.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
        
        // Add quick action buttons
        if (!container.querySelector('.quick-actions')) {
            const quickActions = document.createElement('div');
            quickActions.className = 'quick-actions';
            quickActions.style.cssText = `
                position: absolute;
                bottom: 10px;
                left: 50%;
                transform: translateX(-50%);
                display: flex;
                gap: 10px;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            
            quickActions.innerHTML = `
                <button class="quick-btn add-to-cart" style="background: #28a745; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer; font-size: 12px;">
                    <i class="fas fa-shopping-cart"></i> Add
                </button>
                <button class="quick-btn add-to-wishlist" style="background: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer; font-size: 12px;">
                    <i class="far fa-heart"></i> Like
                </button>
            `;
            
            container.style.position = 'relative';
            container.appendChild(quickActions);
            
            // Show/hide quick actions on hover
            container.addEventListener('mouseenter', () => {
                quickActions.style.opacity = '1';
            });
            
            container.addEventListener('mouseleave', () => {
                quickActions.style.opacity = '0';
            });
            
            // Add event listeners to quick action buttons
            const addToCartBtn = quickActions.querySelector('.add-to-cart');
            const addToWishlistBtn = quickActions.querySelector('.add-to-wishlist');
            
            addToCartBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                addToCart(getProductData(container));
            });
            
            addToWishlistBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                addToWishlist(getProductData(container));
            });
        }
    });
}

function getProductData(container) {
    const img = container.querySelector('img');
    const text = container.querySelector('.circle-text, p');
    const price = container.querySelector('span');
    
    return {
        id: Math.random().toString(36).substr(2, 9),
        name: text ? text.textContent.trim() : 'Product',
        image: img ? img.src : '',
        price: price ? price.textContent : '₹999',
        category: 'General'
    };
}

// Cart Functionality
function setupCartFunctionality() {
    const cartIcon = document.querySelector('.icon.cart');
    if (cartIcon) {
        cartIcon.addEventListener('click', function() {
            toggleCart();
        });
        
        // Add cart badge
        const badge = document.createElement('span');
        badge.className = 'cart-badge';
        badge.style.cssText = `
            position: absolute;
            top: -5px;
            right: -5px;
            background: #dc3545;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            font-size: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        badge.textContent = '0';
        cartIcon.style.position = 'relative';
        cartIcon.appendChild(badge);
    }
}

function addToCart(product) {
    cart.push(product);
    updateCartBadge();
    showNotification(`${product.name} added to cart!`);
    animateCartIcon();
}

function updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    if (badge) {
        badge.textContent = cart.length;
        badge.style.opacity = cart.length > 0 ? '1' : '0';
    }
}

function animateCartIcon() {
    const cartIcon = document.querySelector('.icon.cart i');
    if (cartIcon) {
        cartIcon.style.transform = 'scale(1.3)';
        cartIcon.style.color = '#28a745';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
            cartIcon.style.color = '';
        }, 300);
    }
}

function toggleCart() {
    let cartModal = document.querySelector('.cart-modal');
    
    if (!cartModal) {
        cartModal = createCartModal();
        document.body.appendChild(cartModal);
    }
    
    updateCartDisplay();
    cartModal.style.display = cartModal.style.display === 'none' ? 'block' : 'none';
}

function createCartModal() {
    const modal = document.createElement('div');
    modal.className = 'cart-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        z-index: 10000;
        display: none;
    `;
    
    modal.innerHTML = `
        <div style="position: absolute; right: 0; top: 0; width: 400px; height: 100%; background: white; padding: 20px; overflow-y: auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h2>Shopping Cart</h2>
                <button class="close-cart" style="background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
            </div>
            <div class="cart-items"></div>
            <div class="cart-footer" style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;">
                <div class="cart-total" style="font-weight: bold; margin-bottom: 10px;">Total: ₹0</div>
                <button class="checkout-btn" style="width: 100%; background: #28a745; color: white; border: none; padding: 15px; border-radius: 5px; cursor: pointer; font-size: 16px;">
                    Proceed to Checkout
                </button>
            </div>
        </div>
    `;
    
    // Close cart event
    modal.querySelector('.close-cart').addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Checkout event
    modal.querySelector('.checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('Your cart is empty!');
            return;
        }
        processCheckout();
    });
    
    return modal;
}

function updateCartDisplay() {
    const cartItems = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666;">Your cart is empty</p>';
        cartTotal.textContent = 'Total: ₹0';
        return;
    }
    
    let total = 0;
    cartItems.innerHTML = cart.map((item, index) => {
        const price = parseInt(item.price.replace(/[₹,]/g, '')) || 999;
        total += price;
        
        return `
            <div class="cart-item" style="display: flex; align-items: center; margin-bottom: 15px; padding: 10px; border: 1px solid #eee; border-radius: 5px;">
                <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 3px; margin-right: 10px;">
                <div style="flex: 1;">
                    <div style="font-weight: 500;">${item.name}</div>
                    <div style="color: #666; font-size: 14px;">${item.price}</div>
                </div>
                <button class="remove-item" data-index="${index}" style="background: #dc3545; color: white; border: none; padding: 5px 8px; border-radius: 3px; cursor: pointer;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join('');
    
    cartTotal.textContent = `Total: ₹${total.toLocaleString()}`;
    
    // Add remove item events
    cartItems.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.closest('.remove-item').dataset.index);
            removeFromCart(index);
        });
    });
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartBadge();
    updateCartDisplay();
    showNotification('Item removed from cart');
}

function processCheckout() {
    showNotification('Redirecting to checkout...');
    setTimeout(() => {
        alert(`Order Summary:\n\nItems: ${cart.length}\nTotal: ₹${cart.reduce((sum, item) => sum + (parseInt(item.price.replace(/[₹,]/g, '')) || 999), 0).toLocaleString()}\n\nThank you for shopping with Vastuni!`);
        cart = [];
        updateCartBadge();
        updateCartDisplay();
        document.querySelector('.cart-modal').style.display = 'none';
    }, 1000);
}

// Wishlist Functionality
function setupWishlistFunctionality() {
    const wishlistIcon = document.querySelector('.icon .fa-heart').parentElement;
    if (wishlistIcon) {
        wishlistIcon.addEventListener('click', function() {
            toggleWishlist();
        });
        
        // Add wishlist badge
        const badge = document.createElement('span');
        badge.className = 'wishlist-badge';
        badge.style.cssText = `
            position: absolute;
            top: -5px;
            right: -5px;
            background: #dc3545;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            font-size: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        badge.textContent = '0';
        wishlistIcon.style.position = 'relative';
        wishlistIcon.appendChild(badge);
    }
}

function addToWishlist(product) {
    const existingIndex = wishlist.findIndex(item => item.id === product.id);
    if (existingIndex === -1) {
        wishlist.push(product);
        showNotification(`${product.name} added to wishlist!`);
    } else {
        wishlist.splice(existingIndex, 1);
        showNotification(`${product.name} removed from wishlist!`);
    }
    updateWishlistBadge();
}

function updateWishlistBadge() {
    const badge = document.querySelector('.wishlist-badge');
    if (badge) {
        badge.textContent = wishlist.length;
        badge.style.opacity = wishlist.length > 0 ? '1' : '0';
    }
}

function toggleWishlist() {
    let wishlistModal = document.querySelector('.wishlist-modal');
    
    if (!wishlistModal) {
        wishlistModal = createWishlistModal();
        document.body.appendChild(wishlistModal);
    }
    
    updateWishlistDisplay();
    wishlistModal.style.display = wishlistModal.style.display === 'none' ? 'block' : 'none';
}

function createWishlistModal() {
    const modal = document.createElement('div');
    modal.className = 'wishlist-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        z-index: 10000;
        display: none;
    `;
    
    modal.innerHTML = `
        <div style="position: absolute; right: 0; top: 0; width: 400px; height: 100%; background: white; padding: 20px; overflow-y: auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h2>My Wishlist</h2>
                <button class="close-wishlist" style="background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
            </div>
            <div class="wishlist-items"></div>
        </div>
    `;
    
    modal.querySelector('.close-wishlist').addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    return modal;
}

function updateWishlistDisplay() {
    const wishlistItems = document.querySelector('.wishlist-items');
    
    if (!wishlistItems) return;
    
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p style="text-align: center; color: #666;">Your wishlist is empty</p>';
        return;
    }
    
    wishlistItems.innerHTML = wishlist.map((item, index) => `
        <div class="wishlist-item" style="display: flex; align-items: center; margin-bottom: 15px; padding: 10px; border: 1px solid #eee; border-radius: 5px;">
            <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 3px; margin-right: 10px;">
            <div style="flex: 1;">
                <div style="font-weight: 500;">${item.name}</div>
                <div style="color: #666; font-size: 14px;">${item.price}</div>
            </div>
            <div style="display: flex; gap: 5px;">
                <button class="move-to-cart" data-index="${index}" style="background: #28a745; color: white; border: none; padding: 5px 8px; border-radius: 3px; cursor: pointer; font-size: 12px;">
                    <i class="fas fa-shopping-cart"></i>
                </button>
                <button class="remove-wishlist" data-index="${index}" style="background: #dc3545; color: white; border: none; padding: 5px 8px; border-radius: 3px; cursor: pointer;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    // Add event listeners
    wishlistItems.querySelectorAll('.move-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.closest('.move-to-cart').dataset.index);
            moveToCart(index);
        });
    });
    
    wishlistItems.querySelectorAll('.remove-wishlist').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.closest('.remove-wishlist').dataset.index);
            removeFromWishlist(index);
        });
    });
}

function moveToCart(index) {
    const item = wishlist[index];
    addToCart(item);
    wishlist.splice(index, 1);
    updateWishlistBadge();
    updateWishlistDisplay();
    showNotification(`${item.name} moved to cart!`);
}

function removeFromWishlist(index) {
    wishlist.splice(index, 1);
    updateWishlistBadge();
    updateWishlistDisplay();
    showNotification('Item removed from wishlist');
}

// User Authentication
function setupUserAuthentication() {
    const signInIcon = document.querySelector('.icon .fa-user').parentElement;
    if (signInIcon) {
        signInIcon.addEventListener('click', function() {
            if (isSignedIn) {
                showUserMenu();
            } else {
                showSignInModal();
            }
        });
    }
}

function showSignInModal() {
    let signInModal = document.querySelector('.signin-modal');
    
    if (!signInModal) {
        signInModal = createSignInModal();
        document.body.appendChild(signInModal);
    }
    
    signInModal.style.display = 'block';
}

function createSignInModal() {
    const modal = document.createElement('div');
    modal.className = 'signin-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        z-index: 10000;
        display: none;
        align-items: center;
        justify-content: center;
    `;
    
    modal.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 10px; width: 400px; max-width: 90%;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h2>Sign In to Vastuni</h2>
                <button class="close-signin" style="background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
            </div>
            <form class="signin-form">
                <div style="margin-bottom: 15px;">
                    <input type="email" placeholder="Email" required style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; font-size: 14px;">
                </div>
                <div style="margin-bottom: 20px;">
                    <input type="password" placeholder="Password" required style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; font-size: 14px;">
                </div>
                <button type="submit" style="width: 100%; background: #e6005c; color: white; border: none; padding: 12px; border-radius: 5px; cursor: pointer; font-size: 16px; margin-bottom: 15px;">
                    Sign In
                </button>
                <div style="text-align: center; color: #666;">
                    Don't have an account? <a href="#" class="signup-link" style="color: #e6005c;">Sign Up</a>
                </div>
            </form>
        </div>
    `;
    
    modal.querySelector('.close-signin').addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    modal.querySelector('.signin-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        simulateSignIn(email);
        modal.style.display = 'none';
    });
    
    return modal;
}

function simulateSignIn(email) {
    isSignedIn = true;
    showNotification(`Welcome back, ${email.split('@')[0]}!`);
    
    // Update sign-in icon
    const signInIcon = document.querySelector('.icon .fa-user');
    if (signInIcon) {
        signInIcon.className = 'fas fa-user-circle';
        signInIcon.style.color = '#28a745';
    }
}

// Scroll Effects and Animations
function setupScrollEffects() {
    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Header scroll effect
    let lastScrollTop = 0;
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        header.style.transition = 'transform 0.3s ease';
        lastScrollTop = scrollTop;
        
        // Add background to header when scrolled
        if (scrollTop > 50) {
            header.style.background = 'rgba(250, 235, 222, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#faebdeef';
            header.style.backdropFilter = 'none';
        }
    });
    
    // Add scroll-to-top button
    addScrollToTopButton();
}

function addScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: #e6005c;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
        } else {
            scrollBtn.style.opacity = '0';
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Form Validation
function setupFormValidation() {
    const newsletterForm = document.querySelector('.footer-newsletter');
    if (newsletterForm) {
        const input = newsletterForm.querySelector('input[type="email"]');
        const button = newsletterForm.querySelector('button');
        
        if (button) {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const email = input.value;
                
                if (validateEmail(email)) {
                    showNotification('Successfully subscribed to newsletter!');
                    input.value = '';
                } else {
                    showNotification('Please enter a valid email address!', 'error');
                }
            });
        }
    }
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Loading Animations
function addLoadingAnimations() {
    // Add loading animation to images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '0';
            this.style.transition = 'opacity 0.3s ease';
            setTimeout(() => {
                this.style.opacity = '1';
            }, 100);
        });
    });
    
    // Add entrance animations for sections
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    const sections = document.querySelectorAll('.bar-section, .bar-section2, .product-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Mobile Responsiveness
function setupMobileResponsiveness() {
    // Mobile menu toggle
    if (window.innerWidth <= 768) {
        addMobileMenu();
    }
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth <= 768) {
            addMobileMenu();
        } else {
            removeMobileMenu();
        }
    });
    
    // Touch gestures for product carousel
    addTouchGestures();
}

function addMobileMenu() {
    const navbar = document.querySelector('.navbar');
    let mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    if (!mobileMenuBtn) {
        mobileMenuBtn = document.createElement('button');
        mobileMenuBtn.className = 'mobile-menu-btn';
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        mobileMenuBtn.style.cssText = `
            display: block;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #333;
            margin-left: auto;
        `;
        
        navbar.appendChild(mobileMenuBtn);
        
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Hide panel options on mobile
    const panelOpt = document.querySelector('.panel-opt');
    if (panelOpt && window.innerWidth <= 768) {
        panelOpt.style.display = 'none';
    }
}

function removeMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.remove();
    }
    
    const panelOpt = document.querySelector('.panel-opt');
    if (panelOpt) {
        panelOpt.style.display = 'flex';
    }
}

function toggleMobileMenu() {
    let mobileMenu = document.querySelector('.mobile-menu');
    
    if (!mobileMenu) {
        mobileMenu = createMobileMenu();
        document.body.appendChild(mobileMenu);
    }
    
    mobileMenu.style.display = mobileMenu.style.display === 'none' ? 'block' : 'none';
}

function createMobileMenu() {
    const menu = document.createElement('div');
    menu.className = 'mobile-menu';
    menu.style.cssText = `
        position: fixed;
        top: 70px;
        left: 0;
        width: 100%;
        background: white;
        z-index: 9999;
        display: none;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    `;
    
    const categories = ['Menswear', 'Womenwear', 'Kids', 'Electronics', 'Sports & Fitness', 
                      'Footwear', 'Mobiles', 'Fashion', 'Jewellery', 'Books', 'Beauty', 'Home & Kitchen'];
    
    menu.innerHTML = categories.map(category => 
        `<a href="#" style="display: block; padding: 15px 20px; border-bottom: 1px solid #eee; color: #333; text-decoration: none;">
            ${category}
        </a>`
    ).join('');
    
    // Add click events
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.textContent;
            showNotification(`Browsing ${category} category`);
            menu.style.display = 'none';
        });
    });
    
    return menu;
}

function addTouchGestures() {
    const productContainers = document.querySelectorAll('.product-container');
    
    productContainers.forEach(container => {
        let startX = 0;
        let scrollLeft = 0;
        
        container.addEventListener('touchstart', (e) => {
            startX = e.touches[0].pageX - container.offsetLeft;
            scrollLeft = container.scrollLeft;
        });
        
        container.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const x = e.touches[0].pageX - container.offsetLeft;
            const walk = (x - startX) * 2;
            container.scrollLeft = scrollLeft - walk;
        });
    });
}

// Notification System
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    const bgColor = type === 'error' ? '#dc3545' : '#28a745';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 10001;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Advanced Features
function addAdvancedFeatures() {
    // Product quick view
    addQuickViewFeature();
    
    // Price comparison
    addPriceComparison();
    
    // Recently viewed products
    addRecentlyViewed();
    
    // Product recommendations
    addProductRecommendations();
}

function addQuickViewFeature() {
    const productImages = document.querySelectorAll('.product-box img, .product-card img');
    
    productImages.forEach(img => {
        img.addEventListener('click', function(e) {
            e.preventDefault();
            showQuickView(this);
        });
    });
}

function showQuickView(img) {
    const quickViewModal = document.createElement('div');
    quickViewModal.className = 'quickview-modal';
    quickViewModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        z-index: 10002;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const productContainer = img.closest('.product-box, .product-card, .circle-wrapper');
    const productName = productContainer.querySelector('.circle-text, p')?.textContent || 'Product';
    const productPrice = productContainer.querySelector('span')?.textContent || '₹999';
    
    quickViewModal.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 10px; max-width: 500px; width: 90%;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h2>Quick View</h2>
                <button class="close-quickview" style="background: none; border: none; font-size: 24px; cursor: pointer;">&times;</button>
            </div>
            <div style="display: flex; gap: 20px; align-items: center;">
                <img src="${img.src}" alt="${productName}" style="width: 200px; height: 200px; object-fit: cover; border-radius: 10px;">
                <div style="flex: 1;">
                    <h3 style="margin-bottom: 10px;">${productName}</h3>
                    <div style="font-size: 24px; color: #28a745; font-weight: bold; margin-bottom: 15px;">${productPrice}</div>
                    <div style="margin-bottom: 15px; color: #666;">
                        ⭐⭐⭐⭐⭐ (4.5/5) | 128 reviews
                    </div>
                    <div style="display: flex; gap: 10px;">
                        <button class="qv-add-cart" style="background: #28a745; color: white; border: none; padding: 12px 20px; border-radius: 5px; cursor: pointer; flex: 1;">
                            Add to Cart
                        </button>
                        <button class="qv-add-wishlist" style="background: #dc3545; color: white; border: none; padding: 12px 20px; border-radius: 5px; cursor: pointer;">
                            ♥
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(quickViewModal);
    
    // Event listeners
    quickViewModal.querySelector('.close-quickview').addEventListener('click', () => {
        quickViewModal.remove();
    });
    
    quickViewModal.addEventListener('click', (e) => {
        if (e.target === quickViewModal) {
            quickViewModal.remove();
        }
    });
    
    quickViewModal.querySelector('.qv-add-cart').addEventListener('click', () => {
        addToCart(getProductData(productContainer));
        quickViewModal.remove();
    });
    
    quickViewModal.querySelector('.qv-add-wishlist').addEventListener('click', () => {
        addToWishlist(getProductData(productContainer));
        quickViewModal.remove();
    });
}

// Price Comparison Feature
function addPriceComparison() {
    // This would integrate with price comparison APIs in a real application
    const productPrices = document.querySelectorAll('.product-box span, .product-card .offer');
    
    productPrices.forEach(priceElement => {
        if (Math.random() > 0.7) { // Randomly show comparison for some products
            const compareBtn = document.createElement('small');
            compareBtn.textContent = 'Compare prices';
            compareBtn.style.cssText = `
                display: block;
                color: #007bff;
                cursor: pointer;
                text-decoration: underline;
                font-size: 11px;
                margin-top: 2px;
            `;
            
            compareBtn.addEventListener('click', () => {
                showNotification('Price comparison feature coming soon!');
            });
            
            priceElement.parentElement.appendChild(compareBtn);
        }
    });
}

// Recently Viewed Products
function addRecentlyViewed() {
    let recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
    
    // Add product to recently viewed when clicked
    const productLinks = document.querySelectorAll('.product-box a, .product-card a');
    productLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const productContainer = this.closest('.product-box, .product-card');
            const product = getProductData(productContainer);
            
            // Remove if already exists
            recentlyViewed = recentlyViewed.filter(item => item.id !== product.id);
            
            // Add to beginning
            recentlyViewed.unshift(product);
            
            // Keep only last 10 items
            recentlyViewed = recentlyViewed.slice(0, 10);
            
            // In a real application, this would use a proper storage solution
            // localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
        });
    });
}

// Product Recommendations
function addProductRecommendations() {
    // Add "You might also like" section
    const recommendationSection = document.createElement('div');
    recommendationSection.className = 'recommendations-section';
    recommendationSection.style.cssText = `
        background: white;
        margin: 20px;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    `;
    
    recommendationSection.innerHTML = `
        <h2 style="margin-bottom: 20px;">You might also like</h2>
        <div class="recommendation-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px;">
            ${generateRecommendations().map(product => `
                <div class="recommendation-item" style="text-align: center; padding: 10px; border: 1px solid #eee; border-radius: 8px; cursor: pointer;">
                    <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 120px; object-fit: cover; border-radius: 5px; margin-bottom: 10px;">
                    <div style="font-weight: 500; margin-bottom: 5px;">${product.name}</div>
                    <div style="color: #28a745; font-weight: bold;">${product.price}</div>
                </div>
            `).join('')}
        </div>
    `;
    
    // Insert before footer
    const footer = document.querySelector('footer');
    if (footer) {
        footer.parentElement.insertBefore(recommendationSection, footer);
    }
    
    // Add click events to recommendations
    recommendationSection.querySelectorAll('.recommendation-item').forEach(item => {
        item.addEventListener('click', function() {
            const productName = this.querySelector('div').textContent;
            showNotification(`Viewing ${productName}`);
        });
    });
}

function generateRecommendations() {
    const sampleProducts = [
        { name: 'Premium Shirt', price: '₹899', image: 'shirt.jpg' },
        { name: 'Casual Wear', price: '₹599', image: 'men.jpeg' },
        { name: 'Smart Watch', price: '₹2999', image: 'watch.jpg' },
        { name: 'Sneakers', price: '₹1299', image: 'shoe.jpg' }
    ];
    
    return sampleProducts.sort(() => 0.5 - Math.random()).slice(0, 4);
}

// Initialize advanced features
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addAdvancedFeatures, 1000);
});

// Performance optimization
function optimizePerformance() {
    // Lazy loading for images
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    images.forEach(img => {
        if (img.src && img.src.includes('.jpg') || img.src.includes('.png')) {
            imageObserver.observe(img);
        }
    });
}

// Call performance optimization
setTimeout(optimizePerformance, 2000);

// Console welcome message
console.log(`
🛍️ Welcome to Vastuni E-commerce Platform!
✅ All interactive features are now active:
   • Search functionality
   • Shopping cart & wishlist
   • User authentication simulation  
   • Mobile responsiveness
   • Smooth animations
   • Product quick view
   • Notification system
   
🚀 Your website is now fully functional!
`);

// Export functions for potential external use
window.Vastuni = {
    addToCart,
    addToWishlist,
    showNotification,
    performSearch
};