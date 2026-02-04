// Simple cart functionality
let cart = [];

function addToCart(productName, price) {
    cart.push({ name: productName, price: parseFloat(price) });
    alert(`${productName} added to cart!`);
    updateCartCount();
}

function updateCartCount() {
    // For simplicity, just log the cart items
    console.log('Cart items:', cart);
    // In a real app, you'd update a cart icon or display
}

// Add event listeners to all "Add to Cart" buttons
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.add-to-cart');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const product = this.parentElement;
            const name = product.querySelector('h4').textContent;
            const price = product.querySelector('p').textContent.replace('$', '');
            addToCart(name, price);
        });
    });
});
