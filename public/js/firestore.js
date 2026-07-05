import { db } from "./firebase.js";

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

    await addDoc(collection(db, "messages"), {

        name,
        text,
        time: serverTimestamp()

    });

}

// ===========================
// Listen Messages (Realtime)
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