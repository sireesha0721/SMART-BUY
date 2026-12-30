const products = [
{ id: 1, name: "Beautiful Kurti", price: 599, category: "Fashion", emoji: "👗", image: "images/kurti.jpg" },

{ id: 2, name: "Hand Bag", price: 799, category: "Fashion", emoji: "👜", image: "images/handbag.jpg" },

{ id: 3, name: "Lipstick", price: 199, category: "Beauty", emoji: "💄", image: "images/lipstick.jpg" },

{ id: 4, name: "Face Cream", price: 299, category: "Beauty", emoji: "🧴", image: "images/facecream.jpg" },

{ id: 5, name: "Headphones", price: 999, category: "Electronics", emoji: "🎧", image: "images/headphones.jpg" },

{ id: 6, name: "Smart Watch", price: 1499, category: "Electronics", emoji: "⌚", image: "images/smartwatch.jpg" },

{ id: 7, name: "Table Lamp", price: 499, category: "Home", emoji: "💡", image: "images/lamp.jpg" },

{ id: 8, name: "Flower Vase", price: 399, category: "Home", emoji: "🏺", image: "images/vase.jpg" }
];

let cart = [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalElement = document.getElementById("total");

// Display products
function displayProducts(items) {
    productList.innerHTML = "";

    items.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        const img = document.createElement("img");
        img.src = product.image || "";
        img.alt = product.name;
        img.style.width = "100%";
        img.style.height = "180px";
        img.style.objectFit = "contain";

card.appendChild(img);
        const name = document.createElement("h3");
        name.textContent = product.emoji + " " + product.name;

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + product.price;

        const button = document.createElement("button");
        button.textContent = "Add to Cart";
        button.onclick = () => addToCart(product.id);

        card.append(name, price, button);
        productList.appendChild(card);
    });
}

// Add products to cart
function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
}

// Update cart and total
function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        const row = document.createElement("p");
        row.textContent = item.name + " × " + item.quantity +
            " = ₹" + (item.price * item.quantity);

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.onclick = () => removeFromCart(item.id);

        row.appendChild(removeButton);
        cartItems.appendChild(row);
    });

    totalElement.textContent = total;
}

// Remove product
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Search products
document.getElementById("search").addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText)
    );

    displayProducts(filtered);
});

// Category filter
function filterProducts(category) {
    const filtered = category === "All"
        ? products
        : products.filter(product => product.category === category);

    displayProducts(filtered);
}

// Checkout
document.getElementById("checkout-form").addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        document.getElementById("order-message").textContent =
            "Please add products to your cart first!";
        return;
    }

    const name = document.getElementById("customer-name").value;

    document.getElementById("order-message").textContent =
        "Thank you " + name + "! Your demo order is successful.";

    cart = [];
    updateCart();
    this.reset();
});

// Start website
displayProducts(products);