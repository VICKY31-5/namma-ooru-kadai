import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCjPJF7Cj7482pIyGQGSsbyCbIG0Wpi_o0",
  authDomain: "namma-ooru-kadai-694da.firebaseapp.com",
  projectId: "namma-ooru-kadai-694da",
  storageBucket: "namma-ooru-kadai-694da.firebasestorage.app",
  messagingSenderId: "979870221514",
  appId: "1:979870221514:web:6c41faa8b57f8ff1e6a033",
  measurementId: "G-3T8WPZE7HD"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

console.log("Firebase Connected ✅");
// Signup
const signupBtn = document.getElementById("signupBtn");

if (signupBtn) {
  signupBtn.addEventListener("click", () => {
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Account Created Successfully!");
        window.location.href = "login.html";
      })
      .catch((error) => {
        alert(error.message);
      });
  });
}

// Login
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Login Successful!");
        window.location.href = "index.html";
      })
      .catch((error) => {
        alert(error.message);
      });
  });
}
// Signup
const signupBtn = document.getElementById("signupBtn");

if (signupBtn) {
  signupBtn.addEventListener("click", async () => {
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account Created Successfully!");
      window.location.href = "login.html";
    } catch (error) {
      alert(error.message);
    }
  });
}
// Login
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
  loginBtn.addEventListener("click", async () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful!");
      window.location.href = "index.html";
    } catch (error) {
      alert(error.message);
    }
  });
}
async function loadProducts() {
  const productsDiv = document.getElementById("products");
  if (!productsDiv) return;

  const querySnapshot = await getDocs(collection(db, "products"));

  productsDiv.innerHTML = "";

  querySnapshot.forEach((doc) => {
    const product = doc.data();

    productsDiv.innerHTML += `
      <div class="product">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button>Add to Cart</button>
      </div>
    `;
  });
}

loadProducts();