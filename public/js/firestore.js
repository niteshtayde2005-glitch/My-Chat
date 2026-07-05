import { auth, db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp,
    query,
    orderBy,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// ===========================
// Save Message
// ===========================

export async function saveMessage(name, text) {

    const user = auth.currentUser;

    if (!user) {
        alert("Please login again.");
        return;
    }

    await addDoc(collection(db, "messages"), {

        uid: user.uid,
        name: name,
        text: text,
        time: serverTimestamp()

    });

}

// ===========================
// Listen Messages
// ===========================

export function listenMessages(callback) {

    const q = query(
        collection(db, "messages"),
        orderBy("time")
    );

    return onSnapshot(q, (snapshot) => {

        const messages = [];

        snapshot.forEach((doc) => {

            messages.push(doc.data());

        });

        callback(messages);

    });

}