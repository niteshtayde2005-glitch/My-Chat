import { auth } from "./firebase.js";
import { createUserProfile } from "./user.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

console.log("AUTH LOADED");

// ======================
// SIGN UP
// ======================

const signupBtn = document.getElementById("signup");

if (signupBtn) {

    signupBtn.addEventListener("click", async () => {

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!name || !email || !password) {
            alert("Please fill all fields.");
            return;
        }

        try {

            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            await updateProfile(userCredential.user, {
                displayName: name
            });

            await createUserProfile();

            alert("Account created successfully!");

            window.location.href = "login.html";

        } catch (error) {

            console.error(error);
            alert(error.message);

        }

    });

}

// ======================
// LOGIN
// ======================

const loginBtn = document.getElementById("login");

if (loginBtn) {

    loginBtn.addEventListener("click", async () => {

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!email || !password) {
            alert("Please fill all fields.");
            return;
        }

        try {

            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            window.location.href = "index.html";

        } catch (error) {

            console.error(error);
            alert(error.message);

        }

    });

}

// ======================
// LOGOUT
// ======================

const logoutBtn = document.getElementById("logout");

if (logoutBtn) {

    logoutBtn.addEventListener("click", async () => {

        await signOut(auth);

        window.location.href = "login.html";

    });

}

// ======================
// AUTH STATE
// ======================

onAuthStateChanged(auth, async (user) => {

    const page = window.location.pathname;

    if (user) {

        await createUserProfile();

        if (
            page.includes("login.html") ||
            page.includes("signup.html")
        ) {

            window.location.href = "index.html";
        }

    } else {

        if (page.includes("index.html")) {

            window.location.href = "login.html";

        }

    }

});