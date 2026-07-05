import { saveMessage, listenMessages } from "./firestore.js";

const socket = io();

// ======================
// DOM
// ======================

const username = document.getElementById("username");
const input = document.getElementById("message");
const btn = document.getElementById("send");
const chat = document.getElementById("chat");

// ======================
// Username Save
// ======================

const savedName = localStorage.getItem("username");

if (savedName) {
    username.value = savedName;
}

username.addEventListener("input", () => {
    localStorage.setItem("username", username.value);
});

// ======================
// Time
// ======================

function getTime(timestamp) {

    if (!timestamp) {

        const now = new Date();

        return now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

    }

    const date = timestamp.toDate();

    return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

}

// ======================
// Show Message
// ======================

function showMessage(data) {

    const bubble = document.createElement("div");

    bubble.className = "bubble";

    if (data.name === username.value.trim()) {

        bubble.classList.add("my-message");

    } else {

        bubble.classList.add("other-message");

    }

    bubble.innerHTML = `
        <strong>${data.name}</strong>
        <p>${data.text}</p>
        <span>${getTime(data.time)}</span>
    `;

    chat.appendChild(bubble);

}

// ======================
// Realtime Messages
// ======================

listenMessages((messages) => {

    chat.innerHTML = "";

    messages.forEach(showMessage);

    chat.scrollTop = chat.scrollHeight;

});

// ======================
// Send
// ======================

async function sendMessage() {

    const msg = input.value.trim();

    if (!msg) return;

    const data = {

        name: username.value || "Anonymous",
        text: msg

    };

    // Socket अभी future use के लिए रहेगा
    socket.emit("chat message", data);

    await saveMessage(data.name, data.text);

    input.value = "";

    input.focus();

}

btn.addEventListener("click", sendMessage);

input.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        sendMessage();

    }

});