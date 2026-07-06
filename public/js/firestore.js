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
// SAVE MESSAGE (Universal)
// ===========================

export async function saveMessage({

    type = "text",
    name,
    text = "",
    fileUrl = "",
    fileName = ""

}) {

    const user = auth.currentUser;

    if (!user) return;

    await addDoc(collection(db, "messages"), {

        uid: user.uid,
        name,
        type,
        text,
        fileUrl,
        fileName,
        time: serverTimestamp()

    });

}

// ===========================
// LISTEN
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