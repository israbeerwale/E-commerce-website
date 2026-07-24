const form = document.getElementById("checkout-form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const payment = document.getElementById("payment").value;

    if(name === "" || email === "" || phone === "" || address === "" || payment === ""){
        alert("Please fill all the fields.");
        return;
    }

    const order = {
        customerName: name,
        email: email,
        phone: phone,
        address: address,
        paymentMethod: payment,
        items: cart,
        orderDate: new Date().toLocaleString()
    };

    localStorage.setItem("lastOrder", JSON.stringify(order));

    localStorage.removeItem("cart");

    alert("Order placed successfully!");

    window.location.href = "order-success.html";

});