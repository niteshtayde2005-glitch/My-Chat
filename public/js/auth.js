console.log("AUTH LOADED");
import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

// ---------------- SIGN UP ----------------

const signupBtn = document.getElementById("signup");

if (signupBtn) {
    signupBtn.addEventListener("click", () => {

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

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

// ---------------- LOGIN ----------------

const loginBtn = document.getElementById("login");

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

// ---------------- LOGOUT ----------------

const logoutBtn = document.getElementById("logout");

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {

        signOut(auth)
            .then(() => {
                alert("Logged Out!");
                window.location.href = "login.html";
            });

    });
}

// ---------------- LOGIN CHECK ----------------

onAuthStateChanged(auth, (user) => {

    const page = window.location.pathname;

    // अगर user login नहीं है और chat page खोल रहा है
    if (!user && page.includes("index.html")) {
        window.location.href = "login.html";
    }

    // अगर user login है और login/signup page खोल रहा है
    if (
        user &&
        (page.includes("login.html") || page.includes("signup.html"))
    ) {
        window.location.href = "index.html";
    }

});