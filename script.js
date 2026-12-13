const celebrateButton = document.getElementById("celebrateButton");
const birthdayPage = document.getElementById("birthdayPage");
const cakePage = document.getElementById("cakePage");
const memoriesPage = document.getElementById("memoriesPage");
const blowButton = document.getElementById("mahakBlow");
const cutButton = document.getElementById("mahakCut");
const cakeMessage = document.getElementById("mahakCakeMessage");

celebrateButton.addEventListener("click", function() {
    const song = document.getElementById("welcomeSong");

    song.currentTime = 0;

    song.play().catch(error => {
        console.log("Audio playback failed:", error);
    });

    birthdayPage.style.display = "none";
    cakePage.style.display = "block";
memoriesPage.style.display = "block";
cakePage.scrollIntoView({ behavior: "smooth" , block: "start" });
});

blowButton.addEventListener("click", function() {
    const flames = document.querySelectorAll(".mahak-flame");
    const smoke = document.querySelector(".mahak-smoke");
    flames.forEach(function(flame) {
        flame.style.opacity = "0";
        flame.style.animation = "none";
    });

    smoke.forEach(function(item) {
        item.classList.remove("show");

        void item.offsetWidth;
        item.classList.add("show");
    });

    blowButton.innerText = "candles Blown";
    blowButton.disabled = true;

    cakeMessage.innerText = "May all your dreams come true, Mahak❣️";

    createCelebrationMessage(25);

});

const surpriseButton =
    document.getElementById("surpriseButton");

const secretMessage =
    document.getElementById("secretMessage");

surpriseButton.addEventListener("click", function() {

    secretMessage.classList.toggle("show");

    if (secretMessage.classList.contains("show")) {
        surpriseButton.innerText = "💗 A message just for you!";
    } else {
        surpriseButton.innerText = "🎁 Open Your Little Surprise";
    }

});


cutButton.addEventListener("click", function() {
    const cakeSlice = document.querySelector(".mahak-slice");
    cakeSlice.classList.add("cut");

    cutButton.innerText = "🍰cake Cut";
    cutButton.disabled = true;

    cakeMessage.innerText = "A sweet slice of happiness for you, Mahak❣️";

    createCelebration(40);
});

function createCelebration(amount) {

    const symbols = [
        "❤️",
        "💕",
        "✨",
        "💗",
        "🎉"
    ];

    for (let i = 0; i < amount; i++) {

        const item =
            document.createElement("span");

        item.innerText =
            symbols[
                Math.floor(Math.random() * symbols.length)
            ];

        item.style.position = "fixed";
        item.style.top = "-30px";

        item.style.left =
            Math.random() * 100 + "vw";

        item.style.fontSize = "22px";
        item.style.zIndex = "9999";
        item.style.pointerEvents = "none";

        document.body.appendChild(item);

        item.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: "translateY(110vh) rotate(600deg)",
                    opacity: 0
                }
            ],
            {
                duration: 2500 + Math.random() * 2000,
                easing: "linear"
            }
        );

        setTimeout(function() {
            item.remove();
        }, 5000);

    }

}

// 3D GIFT BOX INTERACTION

const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");
const giftInstruction = document.getElementById("giftInstruction");

function openBirthdayGift() {

    if (giftBox.classList.contains("open")) {
        return;
    }

    giftBox.classList.add("open");

    giftMessage.classList.add("show");

    giftInstruction.innerText =
        "Your little surprise is open! 💗";

}

giftBox.addEventListener("click", openBirthdayGift);

giftBox.addEventListener("keydown", function(event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openBirthdayGift();
    }
});



