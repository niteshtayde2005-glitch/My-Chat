import { auth, db } from "./firebase.js";

import {
    doc,
    getDoc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

export async function createUserProfile() {

    const user = auth.currentUser;

    if (!user) {
        console.log("User not logged in.");
        return;
    }

    try {

        const userRef = doc(db, "users", user.uid);

        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
            console.log("User already exists.");
            return;
        }

        await setDoc(userRef, {

            uid: user.uid,
            name: user.displayName || "Anonymous",
            email: user.email,
            photo: "",
            status: "online",
            createdAt: serverTimestamp()

        });

        console.log("User profile created.");

    } catch (error) {

        console.error("Create User Error:", error);

    }

}