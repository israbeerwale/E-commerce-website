const productContainer=document.getElementById("product-container");
const searchInput=document.getElementById("search");
const filterButtons=document.querySelectorAll(".filter-btn");
const cartCount = document.getElementById("cart-count");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update Cart Count
function updateCartCount() {
    let count = 0;
    cart.forEach(item=>{
        count+=item.quantity;
    });
    cartCount.textContent = count;
}

// Display Products
function displayProducts(productList) {
    productContainer.innerHTML = "";

    productList.forEach(product => {
        productContainer.innerHTML += `
            <div class="product-card">
                <a href="product.html?id=${product.id}">
                    <img src="${product.image}"
                alt="${product.name}">
                </a>
                
                <div class="product-info">
                    <h3>
                        <a href="product.html?id=${product.id}">
                            ${product.name}
                        </a>
                    </h3>
                    <p>${product.category}</p>
                    <h4 class="price">₹${product.price}</h4>

                    <button class="add-cart"
                        onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    });
}

// Add to Cart
function addToCart(id) {

    const product = products.find(item => item.id === id);
    const existingProduct = cart.find(item => item.id ===id);
    if(existingProduct){
        existingProduct.quantity++;   
    }else{
        cart.push({
            ...product,
            quantity:1
        });
    }
    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(product.name + " added to cart!");
}


// Search
searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);

});

// Category Filter
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;

        if (category === "All") {
            displayProducts(products);
        } else {

            const filtered = products.filter(product =>
                product.category === category
            );

            displayProducts(filtered);
        }

    });

});

// Initial Load
displayProducts(products);
updateCartCount();