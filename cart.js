const cartItems=document.getElementsById("cart-items");
const total =document.getElementById("total");
let cart =JSON.parse(localStorage.getItem("cart")) || [];

function displayCart(){
    cartItems.innerHTML="";
    let totalprice = 0;
    if(cart.length === 0){
        cartItems.innerHTML="<h3>Your cart is empty!<h3>";
        total.innerHTML="Total: &#0";
        return;
    }

    cart.forEach((item,index)=>{
        totalPrice += item.price*item.qauntity;
        cartItems.innerHTML += `
        <div class="product-card">
            <img src="${item.image}" alt="${item.name}">
            <div class="product-info">
                <h3>${item.name}</h3>
                <p>${item.category}</p>
                <h4 class="price">&#${item.price}</h4>
                <p><strong>Qauntity:</strong> ${item.qauntity}</p>
                <button onclick="increaseQuantity(${index})">+</button>
                <button onclick="decreaseQuantity(${index})">-</button>
            </div>
        </div>
        `;
    });

    total.innerHTML = `Total : &#${totalPrice}`;

}
function increaseQuantity(index){

    cart[index].quantity++;

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}
function decreaseQuantity(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }else{

        cart.splice(index,1);

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

function removeItem(index){
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    displayCart();
}

document.getElementBYId("checkout").addEventListener("click",()=>{
    if(cart.length===0){
        alert("Your cart is empty!");
        return;
    }

    alert("Order Placed successfully!");
    cart=[];
    localStorage.setItem("cart",JSON.stringify(cart));
    displayCart();

});
displayCart();