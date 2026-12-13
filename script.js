
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // PAGE ELEMENTS
    // =====================================

    const birthdayPage = document.getElementById("birthdayPage");
    const cakePage = document.getElementById("cakePage");
    const memoriesPage = document.getElementById("memoriesPage");
    const quizPage = document.getElementById("quizPage");

    // =====================================
    // BIRTHDAY CELEBRATION
    // =====================================

    const celebrateButton = document.getElementById("celebrateButton");

    celebrateButton.addEventListener("click", function () {

        const song = document.getElementById("welcomeSong");

        song.currentTime = 0;

        song.play().catch(error => {
            console.log("Audio playback failed:", error);
        });

        birthdayPage.style.display = "none";
        cakePage.style.display = "block";
        memoriesPage.style.display = "block";

        cakePage.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });


    // =====================================
    // BLOW CANDLES
    // =====================================

    const blowButton = document.getElementById("mahakBlow");

    const cakeMessage = document.getElementById("mahakCakeMessage");

    blowButton.addEventListener("click", function () {

        const flames = document.querySelectorAll(".mahak-flame");

        const smoke = document.querySelectorAll(".mahak-smoke");

        flames.forEach(function (flame) {
            flame.style.opacity = "0";
            flame.style.animation = "none";
        });

        smoke.forEach(function (item) {

            item.classList.remove("show");

            void item.offsetWidth;

            item.classList.add("show");

        });

        blowButton.innerText = "Candles Blown 💗";

        blowButton.disabled = true;

        cakeMessage.innerText =
            "May all your dreams come true, Mahak❣️";

        createCelebration(25);

    });


    // =====================================
    // CUT THE CAKE
    // =====================================

    const cutButton = document.getElementById("mahakCut");

    cutButton.addEventListener("click", function () {

        const cakeSlice = document.querySelector(".mahak-slice");

        cakeSlice.classList.add("cut");

        cutButton.innerText = "🍰 Cake Cut";

        cutButton.disabled = true;

        cakeMessage.innerText =
            "A sweet slice of happiness for you, Mahak❣️";

        createCelebration(40);

    });


    // =====================================
    // SURPRISE MESSAGE
    // =====================================

    const surpriseButton = document.getElementById("surpriseButton");

    const secretMessage = document.getElementById("secretMessage");

    surpriseButton.addEventListener("click", function () {

        secretMessage.classList.toggle("show");

        if (secretMessage.classList.contains("show")) {

            surpriseButton.innerText =
                "💗 A message just for you!";

        } else {

            surpriseButton.innerText =
                "🎁 Open Your Little Surprise";

        }

    });


    // =====================================
    // 3D GIFT BOX
    // =====================================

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

    giftBox.addEventListener("keydown", function (event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            openBirthdayGift();

        }

    });


    // =====================================
    // CELEBRATION ANIMATION
    // =====================================

    function createCelebration(amount) {

        const symbols = [
            "❤️",
            "💕",
            "✨",
            "💗",
            "🎉"
        ];

        for (let i = 0; i < amount; i++) {

            const item = document.createElement("span");

            item.innerText =
                symbols[Math.floor(Math.random() * symbols.length)];

            item.style.position = "fixed";
            item.style.top = "-30px";
            item.style.left = Math.random() * 100 + "vw";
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

            setTimeout(function () {
                item.remove();
            }, 5000);

        }

    }


    // =====================================
    // FRIENDSHIP QUIZ QUESTIONS
    // =====================================

    const quizQuestions = [

        {
            question: "which is my favourite spot in campus?",
            options: ["classroom", "park", "deserted road", "canteen"],
            answer: 2
        },

        {
            question: "What do I love doing the most with you?",
            options: ["Sleeping", "Eating", "Travelling", "Shopping"],
            answer: 2
        },

        {
            question: "What makes me happiest among these?",
            options: ["Food with u", "u with food", "just u", "nothing"],
            answer: 1
        },

        {
            question: "Which food do I like the most among these?",
            options: ["Pav bhaji", "Biryani", "Rolls", "Pasta"],
            answer: 1
        },

        {
            question: "Am I an emotional person?",
            options: ["Never", "No", "Sometimes", "yes"],
            answer: 3
        },

        {
            question: "What do I prefer?",
            options: ["Night out", "Staying in hostel", "sleeping", "effective time with u"],
            answer: 3
        },

        {
            question: "What kind of person am I?",
            options: ["Emotional but strong", "Quiet and observant", "Talkative", "none of the above"],
            answer: 1
        },

        {
            question: "What do I enjoy the most in my free time?",
            options: ["Watching Movies", "Listening to Music", "Talking to friends", "exploring something new"],
            answer: 3
        },

        {
            question: "What matters most to me in friendship?",
            options: ["Gifts", "Money", "Trust", "Respect"],
            answer: 2
        },

        {
            question: "Who is my favourite person in clg?",
            options: [
                "Mahak",
                "Mahak",
                "Mahak",
                "Obviously Mahak ❤️"
            ],
            answer: 3
        }

    ];


    // =====================================
    // QUIZ VARIABLES
    // =====================================

    let currentQuestion = 0;

    let score = 0;

    let answered = false;


    // =====================================
    // QUIZ ELEMENTS
    // =====================================

    const openQuizButton =
        document.getElementById("openQuizButton");

    const quizQuestion =
        document.getElementById("quizQuestion");

    const quizOptions =
        document.getElementById("quizOptions");

    const quizFeedback =
        document.getElementById("quizFeedback");

    const quizScore =
        document.getElementById("quizScore");

    const questionNumber =
        document.getElementById("questionNumber");

    const quizProgress =
        document.getElementById("quizProgress");

    const nextQuestionBtn =
        document.getElementById("nextQuestionBtn");

    const quizResult =
        document.getElementById("quizResult");

    const finalScore =
        document.getElementById("finalScore");

    const finalMessage =
        document.getElementById("finalMessage");

    const quizCard =
        document.querySelector(".quiz-card");

    const scoreDisplay =
        document.querySelector(".quiz-score");


    // =====================================
    // OPEN QUIZ PAGE
    // =====================================

    openQuizButton.addEventListener("click", function () {

        memoriesPage.style.display = "none";

        quizPage.style.display = "block";

        currentQuestion = 0;

        score = 0;

        quizScore.innerText = score;

        quizResult.style.display = "none";

        quizCard.style.display = "block";

        scoreDisplay.style.display = "block";

        showQuestion();

        quizPage.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });


    // =====================================
    // SHOW QUIZ QUESTION
    // =====================================

    function showQuestion() {

        answered = false;

        const question = quizQuestions[currentQuestion];

        quizQuestion.innerText = question.question;

        questionNumber.innerText =
            `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

        quizFeedback.innerText = "";

        nextQuestionBtn.style.display = "none";

        quizProgress.style.width =
            `${(currentQuestion / quizQuestions.length) * 100}%`;

        quizOptions.innerHTML = "";

        question.options.forEach(function (option, index) {

            const button = document.createElement("button");

            button.innerText = option;

            button.classList.add("quiz-option");

            button.type = "button";

            button.addEventListener("click", function () {

                checkAnswer(index);

            });

            quizOptions.appendChild(button);

        });

    }


    // =====================================
    // CHECK ANSWER
    // =====================================

    function checkAnswer(selected) {

        if (answered) {
            return;
        }

        answered = true;

        const question = quizQuestions[currentQuestion];

        const buttons =
            document.querySelectorAll(".quiz-option");

        buttons.forEach(function (button, index) {

            button.disabled = true;

            if (index === question.answer) {

                button.classList.add("correct");

            }

            if (index === selected &&
                selected !== question.answer) {

                button.classList.add("wrong");

            }

        });


        if (selected === question.answer) {

            score++;

            quizFeedback.innerText =
                "Correct answer! You know me so well. ";

        } else {

            quizFeedback.innerText =
                "Oops! Wrong answer. Try the next one.";

        }

        quizScore.innerText = score;

        nextQuestionBtn.style.display = "inline-block";

        if (currentQuestion === quizQuestions.length - 1) {

            nextQuestionBtn.innerText = "See Your Result 🎉";

        } else {

            nextQuestionBtn.innerText = "Next Question ";

        }

    }


    // =====================================
    // NEXT QUESTION
    // =====================================

    nextQuestionBtn.addEventListener("click", function () {

        currentQuestion++;

        if (currentQuestion < quizQuestions.length) {

            showQuestion();

        } else {

            showQuizResult();

        }

    });


    // =====================================
    // FINAL QUIZ RESULT
    // =====================================

    function showQuizResult() {

        quizProgress.style.width = "100%";

        quizCard.style.display = "none";

        scoreDisplay.style.display = "none";

        nextQuestionBtn.style.display = "none";

        quizResult.style.display = "block";

        finalScore.innerText =
            `Your Score: ${score}/${quizQuestions.length} 💗`;

        if (score === 10) {

            finalMessage.innerText =
                "Perfect! You know me inside out. 🥹❤️";

        } else if (score >= 7) {

            finalMessage.innerText =
                "Wow! Our friendship is truly special. 💕";

        } else if (score >= 4) {

            finalMessage.innerText =
                "Not bad! But you still have more to learn. 😜";

        } else {

            finalMessage.innerText =
                "We need more friendship dates ";

        }

        quizResult.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }


    // =====================================
    // RESTART QUIZ
    // =====================================

    const restartQuizButton =
        document.getElementById("restartQuizButton");

    restartQuizButton.addEventListener("click", function () {

        currentQuestion = 0;

        score = 0;

        quizScore.innerText = score;

        quizCard.style.display = "block";

        scoreDisplay.style.display = "block";

        quizResult.style.display = "none";

        showQuestion();

        quizPage.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

document.addEventListener("click", function(event) {

    if (event.target.id === "homeButton") {

        // Hide all other pages
        document.querySelectorAll(
            "#birthdayPage, #cakePage, #memoriesPage, #quizPage, #finalPage"
        ).forEach(function(page) {
            if (page) {
                page.style.display = "none";
            }
        });

        // Show first birthday page
        document.getElementById("birthdayPage").style.display = "flex";

        // Return to top
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

});

document.addEventListener("click", function(event) {

    if (event.target.id === "sendMessageBtn") {

        const message = document
            .getElementById("mahakMessage")
            .value.trim();

        if (message === "") {
            alert("Mahak, write a little message first! 💗");
            return;
        }

        // Replace with your WhatsApp number
        const phoneNumber = "917781878992";

        const text =
            "Hey Nancy! ❤️ Here is my message for you:\n\n"
            + message;

        const whatsappURL =
            "https://wa.me/" + phoneNumber +
            "?text=" + encodeURIComponent(text);

        window.open(whatsappURL, "_blank");

    }

});




