// =====================================
// NAMMA OORU KADAI - ADMIN.JS
// =====================================


// =====================================
// ADMIN LOGIN DETAILS
// =====================================

let adminUsername = "admin";

let adminPassword = "1234";


// =====================================
// ADMIN LOGIN
// =====================================

function adminLogin() {


    let usernameElement =
        document.getElementById("adminUsername");


    let passwordElement =
        document.getElementById("adminPassword");


    let loginMessage =
        document.getElementById("adminLoginMessage");


    if (!usernameElement || !passwordElement) {

        alert("Login form not found! ⚠️");

        return;

    }


    let username =
        usernameElement.value.trim();


    let password =
        passwordElement.value.trim();


    // CHECK USERNAME

    if (username === "") {

        alert("Please enter username! 👤");

        return;

    }


    // CHECK PASSWORD

    if (password === "") {

        alert("Please enter password! 🔐");

        return;

    }


    // LOGIN CHECK

    if (

        username === adminUsername &&

        password === adminPassword

    ) {


        // SAVE ADMIN LOGIN

        localStorage.setItem(
            "adminLoggedIn",
            "true"
        );


        // SHOW SUCCESS MESSAGE

        if (loginMessage) {

            loginMessage.innerText =
                "✅ Login Successful!";

            loginMessage.style.color =
                "green";

        }


        alert(
            "✅ Admin Login Successful! 🎉"
        );


        // SHOW ADMIN PANEL

        showAdminPanel();


    } else {


        if (loginMessage) {

            loginMessage.innerText =
                "❌ Invalid Username or Password!";

            loginMessage.style.color =
                "red";

        }


        alert(
            "❌ Wrong Username or Password!"
        );

    }

}


// =====================================
// SHOW ADMIN PANEL
// =====================================

function showAdminPanel() {


    let loginBox =
        document.getElementById("adminLoginBox");


    let adminPanel =
        document.getElementById("adminPanel");


    if (loginBox) {

        loginBox.style.display =
            "none";

    }


    if (adminPanel) {

        adminPanel.style.display =
            "block";

    }


    loadAdminData();

}


// =====================================
// LOGOUT ADMIN
// =====================================

function adminLogout() {


    localStorage.removeItem(
        "adminLoggedIn"
    );


    let loginBox =
        document.getElementById("adminLoginBox");


    let adminPanel =
        document.getElementById("adminPanel");


    if (loginBox) {

        loginBox.style.display =
            "block";

    }


    if (adminPanel) {

        adminPanel.style.display =
            "none";

    }


    alert(
        "👋 Admin Logged Out!"
    );

}


// =====================================
// ADD FOOD
// =====================================

function addFood() {


    let foodNameElement =
        document.getElementById("foodName");


    let foodPriceElement =
        document.getElementById("foodPrice");


    let foodCategoryElement =
        document.getElementById("foodCategory");


    if (

        !foodNameElement ||

        !foodPriceElement ||

        !foodCategoryElement

    ) {

        alert(
            "Food form not found! ⚠️"
        );

        return;

    }


    let foodName =
        foodNameElement.value.trim();


    let foodPrice =
        foodPriceElement.value.trim();


    let foodCategory =
        foodCategoryElement.value.trim();


    // CHECK FOOD NAME

    if (foodName === "") {

        alert(
            "Please enter food name! 🍔"
        );

        return;

    }


    // CHECK PRICE

    if (foodPrice === "") {

        alert(
            "Please enter food price! 💰"
        );

        return;

    }


    // GET OLD FOODS

    let foods =
        JSON.parse(
            localStorage.getItem("foods")
        ) || [];


    // CREATE NEW FOOD

    let newFood = {


        id:
            Date.now(),


        name:
            foodName,


        price:
            Number(foodPrice),


        category:
            foodCategory

    };


    // ADD FOOD

    foods.push(newFood);


    // SAVE FOOD

    localStorage.setItem(

        "foods",

        JSON.stringify(foods)

    );


    alert(
        "✅ Food Added Successfully! 🍔"
    );


    // CLEAR FORM

    foodNameElement.value =
        "";


    foodPriceElement.value =
        "";


    foodCategoryElement.value =
        "";


    // LOAD DATA

    loadAdminData();

}


// =====================================
// LOAD ADMIN DATA
// =====================================

function loadAdminData() {


    let foods =
        JSON.parse(

            localStorage.getItem("foods")

        ) || [];


    let foodList =
        document.getElementById(
            "adminFoodList"
        );


    if (!foodList) {

        return;

    }


    foodList.innerHTML =
        "";


    if (foods.length === 0) {


        foodList.innerHTML =

            "<p>No food items added yet. 🍽️</p>";


        return;

    }


    foods.forEach(

        function (food) {


            let foodBox =
                document.createElement(
                    "div"
                );


            foodBox.className =
                "admin-food-item";


            foodBox.innerHTML = `

                <h3>
                    🍔 ${food.name}
                </h3>

                <p>
                    💰 Price: ₹${food.price}
                </p>

                <p>
                    📂 Category: ${food.category}
                </p>

                <button
                    onclick="deleteFood(${food.id})">

                    ❌ Delete

                </button>

                <hr>

            `;


            foodList.appendChild(
                foodBox
            );

        }

    );

}


// =====================================
// DELETE FOOD
// =====================================

function deleteFood(foodID) {


    let confirmDelete =
        confirm(

            "Are you sure you want to delete this food? 🗑️"

        );


    if (!confirmDelete) {

        return;

    }


    let foods =
        JSON.parse(

            localStorage.getItem("foods")

        ) || [];


    foods =
        foods.filter(

            function (food) {

                return food.id !== foodID;

            }

        );


    localStorage.setItem(

        "foods",

        JSON.stringify(foods)

    );


    alert(
        "✅ Food Deleted Successfully!"
    );


    loadAdminData();

}


// =====================================
// CHECK ADMIN LOGIN ON PAGE LOAD
// =====================================

document.addEventListener(

    "DOMContentLoaded",

    function () {


        let adminLoggedIn =
            localStorage.getItem(
                "adminLoggedIn"
            );


        if (

            adminLoggedIn === "true"

        ) {


            showAdminPanel();

        }

    }

);