// ===============================
// CART ARRAY
// ===============================

let cart = [];


// ===============================
// DELIVERY CHARGE
// ===============================

let deliveryCharge = 20;


// ===============================
// ADD FOOD TO CART
// ===============================

function addToCart(foodName, price) {

    let existingItem = cart.find(function (item) {

        return item.name === foodName;

    });


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            name: foodName,

            price: price,

            quantity: 1

        });

    }


    alert(foodName + " added to cart! 🛒");


    updateCart();

}


// ===============================
// UPDATE CART
// ===============================

function updateCart() {


    let cartCount =
        document.getElementById("cartCount");


    let totalItems = 0;


    cart.forEach(function (item) {

        totalItems += item.quantity;

    });


    if (cartCount) {

        cartCount.innerText =
            totalItems;

    }


    let cartItems =
        document.getElementById("cartItems");


    if (!cartItems) {

        return;

    }


    cartItems.innerHTML = "";


    let foodTotal = 0;


    cart.forEach(function (item, index) {


        let itemTotal =
            item.price * item.quantity;


        foodTotal += itemTotal;


        let itemElement =
            document.createElement("div");


        itemElement.innerHTML = `

            <p>
                🍽️ <strong>${item.name}</strong>
            </p>

            <p>
                ₹${item.price} × ${item.quantity}
                = ₹${itemTotal}
            </p>

            <button onclick="decreaseQuantity(${index})">
                ➖
            </button>

            <button onclick="increaseQuantity(${index})">
                ➕
            </button>

            <button onclick="removeFromCart(${index})">
                ❌ Remove
            </button>

            <hr>

        `;


        cartItems.appendChild(itemElement);

    });


    let cartTotal =
        document.getElementById("cartTotal");


    if (cartTotal) {

        cartTotal.innerText =
            foodTotal;

    }


    let deliveryChargeElement =
        document.getElementById("deliveryCharge");


    if (deliveryChargeElement) {


        if (cart.length > 0) {

            deliveryChargeElement.innerText =
                deliveryCharge;

        } else {

            deliveryChargeElement.innerText =
                0;

        }

    }


    let finalTotal =
        foodTotal;


    if (cart.length > 0) {

        finalTotal =
            foodTotal + deliveryCharge;

    }


    let finalTotalElement =
        document.getElementById("finalTotal");


    if (finalTotalElement) {

        finalTotalElement.innerText =
            finalTotal;

    }


    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty. 🛒</p>";

    }

}


// ===============================
// INCREASE QUANTITY
// ===============================

function increaseQuantity(index) {


    if (cart[index]) {

        cart[index].quantity++;

        updateCart();

    }

}


// ===============================
// DECREASE QUANTITY
// ===============================

function decreaseQuantity(index) {


    if (!cart[index]) {

        return;

    }


    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }


    updateCart();

}


// ===============================
// REMOVE ITEM
// ===============================

function removeFromCart(index) {


    if (cart[index]) {

        cart.splice(index, 1);

        updateCart();

    }

}


// ===============================
// SHOW ARABU HOTEL MENU
// ===============================

function showArabuMenu() {


    let menu =
        document.getElementById("arabuMenu");


    if (menu) {


        menu.style.display =
            "block";


        menu.scrollIntoView({

            behavior: "smooth"

        });

    }

}


// ===============================
// CUSTOMER LOGIN
// ===============================

function customerLogin() {


    let loginNameElement =
        document.getElementById("loginName");


    let loginPhoneElement =
        document.getElementById("loginPhone");


    let loginMessage =
        document.getElementById("loginMessage");


    if (!loginNameElement || !loginPhoneElement) {

        alert("Login form not found! ⚠️");

        return;

    }


    let loginName =
        loginNameElement.value.trim();


    let loginPhone =
        loginPhoneElement.value.trim();


    if (loginName === "") {

        alert("Please enter your name! 👤");

        return;

    }


    if (loginPhone === "") {

        alert("Please enter your phone number! 📞");

        return;

    }


    if (!/^[0-9]{10}$/.test(loginPhone)) {

        alert(
            "Please enter a valid 10 digit phone number! 📞"
        );

        return;

    }


    // SAVE LOGIN DETAILS

    localStorage.setItem(
        "customerName",
        loginName
    );


    localStorage.setItem(
        "customerPhone",
        loginPhone
    );


    // AUTO FILL DELIVERY DETAILS

    let customerName =
        document.getElementById("customerName");


    let customerPhone =
        document.getElementById("customerPhone");


    if (customerName) {

        customerName.value =
            loginName;

    }


    if (customerPhone) {

        customerPhone.value =
            loginPhone;

    }


    // SUCCESS MESSAGE

    if (loginMessage) {

        loginMessage.innerText =
            "✅ Login Successful! Welcome " +
            loginName +
            " 🎉";


        loginMessage.style.color =
            "green";

    }


    alert(

        "✅ Login Successful! 🎉\n\n" +

        "Welcome " +

        loginName +

        " ❤️"

    );

}


// ===============================
// CUSTOMER LOGOUT
// ===============================

function customerLogout() {


    localStorage.removeItem(
        "customerName"
    );


    localStorage.removeItem(
        "customerPhone"
    );


    let customerName =
        document.getElementById("customerName");


    let customerPhone =
        document.getElementById("customerPhone");


    let loginName =
        document.getElementById("loginName");


    let loginPhone =
        document.getElementById("loginPhone");


    let loginMessage =
        document.getElementById("loginMessage");


    if (customerName) {

        customerName.value =
            "";

    }


    if (customerPhone) {

        customerPhone.value =
            "";

    }


    if (loginName) {

        loginName.value =
            "";

    }


    if (loginPhone) {

        loginPhone.value =
            "";

    }


    if (loginMessage) {

        loginMessage.innerText =
            "🚪 Logged out successfully!";


        loginMessage.style.color =
            "red";

    }


    alert(

        "🚪 You have been logged out successfully!"

    );

}


// ===============================
// SEARCH FOOD
// ===============================

document.addEventListener(

    "DOMContentLoaded",

    function () {


        let searchInput =
            document.getElementById("searchInput");


        if (searchInput) {


            searchInput.addEventListener(

                "keyup",

                function () {


                    let searchText =
                        searchInput.value
                        .toLowerCase();


                    let foodCards =
                        document.querySelectorAll(

                            ".food-card, .menu-item"

                        );


                    foodCards.forEach(

                        function (card) {


                            let foodName =
                                card.querySelector("h3");


                            if (foodName) {


                                let foodText =
                                    foodName.innerText
                                    .toLowerCase();


                                if (

                                    foodText.includes(
                                        searchText
                                    )

                                ) {


                                    card.style.display =
                                        "block";

                                } else {


                                    card.style.display =
                                        "none";

                                }

                            }

                        }

                    );

                }

            );

        }


        // INITIAL CART UPDATE

        updateCart();


        // LOAD SAVED LOGIN DETAILS

        let savedName =
            localStorage.getItem(
                "customerName"
            );


        let savedPhone =
            localStorage.getItem(
                "customerPhone"
            );


        let customerName =
            document.getElementById(
                "customerName"
            );


        let customerPhone =
            document.getElementById(
                "customerPhone"
            );


        let loginName =
            document.getElementById(
                "loginName"
            );


        let loginPhone =
            document.getElementById(
                "loginPhone"
            );


        let loginMessage =
            document.getElementById(
                "loginMessage"
            );


        if (savedName) {


            if (customerName) {

                customerName.value =
                    savedName;

            }


            if (loginName) {

                loginName.value =
                    savedName;

            }


            if (loginMessage) {

                loginMessage.innerText =
                    "👋 Welcome back, " +
                    savedName +
                    "! ❤️";


                loginMessage.style.color =
                    "green";

            }

        }


        if (savedPhone) {


            if (customerPhone) {

                customerPhone.value =
                    savedPhone;

            }


            if (loginPhone) {

                loginPhone.value =
                    savedPhone;

            }

        }

    }

);


// ===============================
// PLACE WHATSAPP ORDER
// ===============================

function placeOrder() {


    let customerNameElement =
        document.getElementById(
            "customerName"
        );


    let customerPhoneElement =
        document.getElementById(
            "customerPhone"
        );


    let customerAddressElement =
        document.getElementById(
            "customerAddress"
        );


    if (

        !customerNameElement ||

        !customerPhoneElement ||

        !customerAddressElement

    ) {

        alert(
            "Delivery form not found! ⚠️"
        );

        return;

    }


    let customerName =
        customerNameElement.value.trim();


    let customerPhone =
        customerPhoneElement.value.trim();


    let customerAddress =
        customerAddressElement.value.trim();


    // CHECK CUSTOMER DETAILS

    if (

        customerName === "" ||

        customerPhone === "" ||

        customerAddress === ""

    ) {


        alert(

            "Please enter your Name, Phone Number and Address! 📍"

        );

        return;

    }


    // CHECK PHONE NUMBER

    if (!/^[0-9]{10}$/.test(customerPhone)) {


        alert(

            "Please enter a valid 10 digit phone number! 📞"

        );

        return;

    }


    // CHECK CART

    if (cart.length === 0) {


        alert(

            "Your cart is empty! 🛒"

        );

        return;

    }


    // GENERATE ORDER ID

    let orderID =

        "NK" +

        Math.floor(

            100000 +

            Math.random() * 900000

        );


    // ORDER MESSAGE

    let orderMessage =

        "Hello Namma Ooru Kadai! 🍔\n\n" +

        "🛒 NEW FOOD ORDER\n\n" +

        "🆔 Order ID: " +

        orderID +

        "\n" +

        "👤 Customer Name: " +

        customerName +

        "\n" +

        "📞 Phone: " +

        customerPhone +

        "\n" +

        "📍 Delivery Address: " +

        customerAddress +

        "\n\n" +

        "🍽️ ORDER ITEMS:\n";


    // FOOD TOTAL

    let foodTotal = 0;


    cart.forEach(

        function (item) {


            let itemTotal =

                item.price *

                item.quantity;


            foodTotal +=
                itemTotal;


            orderMessage +=

                "• " +

                item.name +

                " × " +

                item.quantity +

                " = ₹" +

                itemTotal +

                "\n";

        }

    );


    // FINAL TOTAL

    let finalTotal =

        foodTotal +

        deliveryCharge;


    orderMessage +=

        "\n🍽️ Food Total: ₹" +

        foodTotal +

        "\n🚚 Delivery Charge: ₹" +

        deliveryCharge +

        "\n💰 FINAL TOTAL: ₹" +

        finalTotal;


    // WHATSAPP NUMBER

    let phoneNumber =
        "919585235819";


    // WHATSAPP URL

    let whatsappURL =

        "https://wa.me/" +

        phoneNumber +

        "?text=" +

        encodeURIComponent(
            orderMessage
        );


    // OPEN WHATSAPP

    window.open(

        whatsappURL,

        "_blank"

    );


    // CONFIRMATION

    alert(

        "✅ ORDER CONFIRMED! 🎉\n\n" +

        "🆔 Order ID: " +

        orderID +

        "\n\n" +

        "📦 Your order has been received!\n" +

        "⚡ Delivery in 10–20 minutes!"

    );

}
function payNow() {
    var options = {
        key: "YOUR_KEY_ID",
        amount: 19900,
        currency: "INR",
        name: "Namma Ooru Kadai",
        description: "Order Payment",
        handler: function(response) {
            alert("Payment Successful!");
        }
    };

    var rzp = new Razorpay(options);
    rzp.open();
}
