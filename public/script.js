const socket = io();

const username = document.getElementById("username");
const input = document.getElementById("message");
const btn = document.getElementById("send");
const chat = document.getElementById("chat");

function sendMessage() {
    const msg = input.value.trim();

    if (msg === "") return;

    socket.emit("chat message", {
        name: username.value || "Anonymous",
        text: msg
    });

    input.value = "";
    input.focus();
}

btn.addEventListener("click", sendMessage);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});

socket.on("chat message", (data) => {

    const bubble = document.createElement("div");
    bubble.className = "bubble";

    const myName = username.value.trim() || "Anonymous";

    if (data.name === myName) {
        bubble.classList.add("my-message");
    } else {
        bubble.classList.add("other-message");
    }

    const name = document.createElement("strong");
    name.textContent = data.name;

    const message = document.createElement("p");
    message.textContent = data.text;

    const time = document.createElement("span");

    const now = new Date();

    time.textContent =
        now.getHours().toString().padStart(2, "0") +
        ":" +
        now.getMinutes().toString().padStart(2, "0");

    bubble.appendChild(name);
    bubble.appendChild(message);
    bubble.appendChild(time);

    chat.appendChild(bubble);

    chat.scrollTop = chat.scrollHeight;
});