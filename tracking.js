// ==============================
// ORDER TRACKING
// ==============================

let seconds = 20 * 60; // 20 minutes

const timer = document.getElementById("timer");
const progress = document.getElementById("progress");

const prepareStatus = document.getElementById("prepareStatus");
const deliveryStatus = document.getElementById("deliveryStatus");
const completeStatus = document.getElementById("completeStatus");

// Update Timer
function updateTimer() {

    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    timer.innerHTML =
        String(mins).padStart(2, "0") +
        ":" +
        String(secs).padStart(2, "0");

    // Progress %
    const percent = ((1200 - seconds) / 1200) * 100;
    progress.style.width = percent + "%";

    // Status Updates
    if (seconds <= 900) {
        prepareStatus.classList.add("active");
    }

    if (seconds <= 600) {
        deliveryStatus.classList.add("active");
    }

    if (seconds <= 0) {

        clearInterval(countdown);

        completeStatus.classList.add("active");

        timer.innerHTML = "Delivered ✅";

        progress.style.width = "100%";
    }

    seconds--;
}

// Start Countdown
const countdown = setInterval(updateTimer, 1000);
updateTimer();
// ==============================
// BUTTON FUNCTIONS
// ==============================

// Call Delivery Partner
function callPartner() {
    window.location.href = "tel:+919585235819";
}

// Open Live Location (Google Maps)
function trackLocation() {
    window.open(
        "https://www.google.com/maps",
        "_blank"
    );
}

// Back to Home
function goHome() {
    window.location.href = "index.html";
}

// ==============================
// DELIVERY COMPLETED POPUP
// ==============================

function orderDelivered() {

    alert(
        "🎉 Your order has been delivered!\n\n" +
        "Thank you for ordering from Namma Ooru Kadai ❤️"
    );

}

// Show popup when delivered
const checkDelivery = setInterval(() => {

    if (seconds <= 0) {

        clearInterval(checkDelivery);

        setTimeout(orderDelivered, 1000);

    }

}, 1000);

// ==============================
// PAGE LOADED
// ==============================

window.onload = function () {
    console.log("Order Tracking Started...");
};
const bike = document.getElementById("bike");

function moveBike() {
    const percent = ((1200 - seconds) / 1200) * 100;
    bike.style.left = percent + "%";
}

setInterval(moveBike, 1000);