const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chat = document.getElementById("chat");

// 30 photos
let photoList = [];
let photoIndex = 0;

// Random photo order
function shufflePhotos() {
    photoList = Array.from({ length: 24 }, (_, i) => i + 1);

    for (let i = photoList.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [photoList[i], photoList[j]] =
        [photoList[j], photoList[i]];
    }

    photoIndex = 0;
}

shufflePhotos();

// Bot text message
function addBotText(message) {
    const botMessage = document.createElement("div");
    botMessage.className = "message bot";
    botMessage.textContent = message;
    chat.appendChild(botMessage);
}

// Send random photo
function sendPhoto() {

    if (photoIndex >= photoList.length) {
        shufflePhotos();
        addBotText("Ab puri gallery bharni hai kya meri photos! ❤️");
    }

    const number = photoList[photoIndex];
    photoIndex++;

    const extensions = [".jpg", ".png", ".jpeg"];

    function tryImage(extIndex) {

        if (extIndex >= extensions.length) {
            addBotText("I love you forever mera bachha.");
            return;
        }

        const imagePath =
            "images/pic (" + number + ")" + extensions[extIndex];

        const img = new Image();

        img.onload = function() {
            const botMessage = document.createElement("div");
            botMessage.className = "message bot";

            img.style.width = "100%";
            img.style.maxWidth = "220px";
            img.style.borderRadius = "12px";
            img.style.display = "block";

            botMessage.appendChild(img);
            chat.appendChild(botMessage);

            chat.scrollTop = chat.scrollHeight;
        };

        img.onerror = function() {
            tryImage(extIndex + 1);
        };

        img.src = imagePath;
    }

    tryImage(0);
}

// Main chat system
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const message = input.value.trim();

    if (message === "") return;

    // User message
    const userMessage = document.createElement("div");
    userMessage.className = "message user";
    userMessage.textContent = message;

    chat.appendChild(userMessage);

    const command = message.trim();

    // Photo commands
    const photoCommands = [
        "Apna photo bhejiye babu",
        "Yaar bahut din ho gya aapko dekhe",
        "Ek aur linda",
        "Abhi ki pic bhejiye lala"
    ];

    if (photoCommands.includes(command)) {

        sendPhoto();

    } else {

        // Old reply preserved
        addBotText(
            "Mai bhi thik hu Khana pina hua aapka"
        );

    }

    input.value = "";
    chat.scrollTop = chat.scrollHeight;

});