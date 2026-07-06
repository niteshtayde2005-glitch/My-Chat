import { saveMessage, listenMessages } from "./firestore.js";

const socket = io();

// ======================
// DOM
// ======================

const username = document.getElementById("username");
const input = document.getElementById("message");
const btn = document.getElementById("send");
const chat = document.getElementById("chat");

const emojiBtn = document.getElementById("emoji-btn");
const emojiBox = document.getElementById("emoji-box");

const imageBtn = document.getElementById("image-btn");
const imageInput = document.getElementById("image-input");

const attachBtn = document.getElementById("attach-btn");
const fileInput = document.getElementById("file-input");

// ======================
// Username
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

    if (!timestamp) return "";

    return timestamp.toDate().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

}

// ======================
// Message Renderer
// ======================

function showMessage(data) {

    const bubble = document.createElement("div");

    bubble.className = "bubble";

    if (data.name === username.value.trim()) {

        bubble.classList.add("my-message");

    } else {

        bubble.classList.add("other-message");

    }

    let html = `<strong>${data.name}</strong>`;

    switch (data.type) {

        case "image":

            html += `
                <img
                    src="${data.fileUrl}"
                    style="max-width:100%;
                    border-radius:10px;
                    margin-top:8px;">
            `;

            break;

        case "file":

            html += `
                <a
                    href="${data.fileUrl}"
                    target="_blank">
                    📄 ${data.fileName}
                </a>
            `;

            break;

        default:

            html += `
                <p>${data.text}</p>
            `;

    }

    html += `
        <span>${getTime(data.time)}</span>
    `;

    bubble.innerHTML = html;

    chat.appendChild(bubble);

}

// ======================
// Realtime
// ======================

listenMessages((messages) => {

    chat.innerHTML = "";

    messages.forEach(showMessage);

    chat.scrollTop = chat.scrollHeight;

});

// ======================
// Emoji
// ======================

emojiBtn.addEventListener("click", () => {

    emojiBox.style.display =
        emojiBox.style.display === "block"
            ? "none"
            : "block";

});

emojiBox.addEventListener("click", (e) => {

    if (e.target.tagName !== "SPAN") return;

    input.value += e.target.textContent;

    input.focus();

});

// ======================
// TEXT MESSAGE
// ======================

async function sendMessage() {

    const msg = input.value.trim();

    if (!msg) return;

    await saveMessage({

        type: "text",
        name: username.value || "Anonymous",
        text: msg

    });

    socket.emit("chat message", msg);

    input.value = "";

    input.focus();

}

btn.addEventListener("click", sendMessage);

input.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        sendMessage();

    }

});

// ======================
// IMAGE UPLOAD
// ======================

imageBtn.addEventListener("click", () => {

    imageInput.click();

});

imageInput.addEventListener("change", async (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);
    formData.append("upload_preset", "mychat");

    const response = await fetch(

        "https://api.cloudinary.com/v1_1/ojihxmpl/image/upload",

        {

            method: "POST",
            body: formData

        }

    );

    const result = await response.json();

    await saveMessage({

        type: "image",
        name: username.value || "Anonymous",
        fileUrl: result.secure_url,
        fileName: file.name

    });

    imageInput.value = "";

});

// ======================
// ATTACHMENT
// ======================

attachBtn.addEventListener("click", () => {

    fileInput.click();

});

fileInput.addEventListener("change", async (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);
    formData.append("upload_preset", "mychat");

    const response = await fetch(

        "https://api.cloudinary.com/v1_1/ojihxmpl/auto/upload",

        {

            method: "POST",
            body: formData

        }

    );

    const result = await response.json();

    await saveMessage({

        type: "file",
        name: username.value || "Anonymous",
        fileUrl: result.secure_url,
        fileName: file.name

    });

    fileInput.value = "";

});