import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp,
    getDocs,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Save Message
export async function saveMessage(name, text) {

    await addDoc(collection(db, "messages"), {

        name: name,
        text: text,
        time: serverTimestamp()

    });

}

// Load Messages
export async function loadMessages() {

    const q = query(
        collection(db, "messages"),
        orderBy("time")
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => doc.data());

}