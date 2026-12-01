
let total = 0;

function addToCart(name, price) {

    // Get the cart list
    let cart = document.getElementById("cartItems");

    // Create a new list item
    let item = document.createElement("li");

    // Add product details
    item.innerText = name + " - ₹" + price;

    // Add product to cart
    cart.appendChild(item);

    // Update total price
    total = total + price;

    document.getElementById("total").innerText = total;

    alert(name + " added to cart!");
}
