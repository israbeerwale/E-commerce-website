const productDetails = document.getElementById("product-details");

// Get Product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

// Find Product
const product = products.find(item => item.id === productId);

if(product){

    productDetails.innerHTML = `
    
    <div class="product-card">

        <img src="${product.image}" alt="${product.name}">

        <div class="product-info">

            <h2>${product.name}</h2>

            <p><strong>Category:</strong> ${product.category}</p>

            <h3 class="price">₹${product.price}</h3>

            <p>
                This is a premium quality ${product.name}.
                It is designed for excellent performance,
                durability and comfort. Enjoy the best shopping
                experience with ShopEase.
            </p>

            <button class="add-cart" onclick="addToCart()">
                Add to Cart
            </button>

        </div>

    </div>

    `;

}

function addToCart(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to cart!");

}