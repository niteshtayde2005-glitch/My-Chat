import { saveMessage, loadMessages } from "./firestore.js";

console.log("SCRIPT LOADED");

const socket = io();

const username = document.getElementById("username");
const input = document.getElementById("message");
const btn = document.getElementById("send");
const chat = document.getElementById("chat");

function showMessage(data) {
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.innerHTML = `
        <strong>${data.name}</strong>
        <p>${data.text}</p>
    `;
    chat.appendChild(bubble);
}

async function initChat() {
    try {
        const messages = await loadMessages();
        console.log("Messages Loaded:", messages);

        messages.forEach(showMessage);

    } catch (err) {
        console.error("LOAD ERROR:", err);
    }
}

initChat();

async function sendMessage() {

    try {

        const data = {
            name: username.value || "Anonymous",
            text: input.value
        };

        socket.emit("chat message", data);

        await saveMessage(data.name, data.text);

        console.log("Message Saved");

        input.value = "";

    } catch (err) {

        console.error("SAVE ERROR:", err);

    }

}

btn.addEventListener("click", sendMessage);

socket.on("chat message", showMessage);