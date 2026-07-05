import { auth } from "./firebase.js";
import { createUserProfile } from "./user.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

console.log("AUTH LOADED");

// =======================
// SIGN UP
// =======================

const signupBtn = document.getElementById("signup");

if (signupBtn) {

  signupBtn.addEventListener("click", async () => {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {

      await createUserWithEmailAndPassword(auth, email, password);

      await createUserProfile();

      alert("Account Created Successfully!");

      window.location.href = "login.html";

    } catch (error) {

      console.error(error);
      alert(error.message);

    }

  });

}

// =======================
// LOGIN
// =======================

const loginBtn = document.getElementById("login");

if (loginBtn) {

  loginBtn.addEventListener("click", async () => {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {

      await signInWithEmailAndPassword(auth, email, password);

      await createUserProfile();

      alert("Login Successful!");

      window.location.href = "index.html";

    } catch (error) {

      console.error(error);
      alert(error.message);

    }

  });

}

// =======================
// LOGOUT
// =======================

const logoutBtn = document.getElementById("logout");

if (logoutBtn) {

  logoutBtn.addEventListener("click", async () => {

    try {

      await signOut(auth);

      window.location.href = "login.html";

    } catch (error) {

      console.error(error);

    }

  });

}

// =======================
// AUTH STATE
// =======================

onAuthStateChanged(auth, (user) => {

  const page = window.location.pathname;

  if (!user && page.includes("index.html")) {
    window.location.href = "login.html";
    return;
  }

  if (
    user &&
    (page.includes("login.html") || page.includes("signup.html"))
  ) {
    window.location.href = "index.html";
  }

});