import { db, auth } from "./firebase.js";

import {
    doc,
    setDoc,
    getDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

export async function createUserProfile() {

    const user = auth.currentUser;

    if (!user) return;

    const ref = doc(db, "users", user.uid);

    const snap = await getDoc(ref);

    if (!snap.exists()) {

        await setDoc(ref, {

            uid: user.uid,
            email: user.email,
            name: "",
            photo: "",
            status: "online",
            lastSeen: serverTimestamp()

        });

        console.log("User Profile Created");

    } else {

        console.log("User Already Exists");

    }

}