// Simple cart count stored in localStorage
function getCart() {
    return parseInt(localStorage.getItem('cartCount') || '0');
}

function updateCartDisplay() {
    var el = document.getElementById('cart-count');
    if (el) {
        el.textContent = getCart();
    }
}

function addToCart(productName) {
    var count = getCart() + 1;
    localStorage.setItem('cartCount', count);
    updateCartDisplay();
    alert(productName + ' added to cart!');
}

// Contact form
function setupContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        document.getElementById('form-msg').textContent = 'Thank you! We will get back to you soon.';
        form.reset();
    });
}

document.addEventListener('DOMContentLoaded', function() {
    updateCartDisplay();
    setupContactForm();
});
