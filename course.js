let levels = [
    {
        title: "Level 1 — The Forest of Photosynthesis",
        explanation: "As Naruto Sensei, I will teach you how plants make food using sunlight!",
        challenge: "What gas do plants absorb during photosynthesis?",
        answer: "carbon dioxide",
        reward: 10
    },
    {
        title: "Level 2 — The Human Body Temple",
        explanation: "Luffy here! Let's explore the magical organs that keep you alive!",
        challenge: "Which organ pumps blood?",
        answer: "heart",
        reward: 15
    },
    {
        title: "Level 3 — The Atomic Realm",
        explanation: "Goku will explain atoms, the building blocks of EVERYTHING!",
        challenge: "What charge do electrons have?",
        answer: "negative",
        reward: 20
    }
];

let current = 0;

function loadLevel() {
    document.getElementById("storyText").innerText =
        "Your mission: Travel through worlds, learn science, earn points & badges!";

    document.getElementById("levelTitle").innerText = levels[current].title;
    document.getElementById("levelExplanation").innerText = 
        levels[current].explanation + 
        " (Voice narration can be generated via TTS API)";
    document.getElementById("challengeQuestion").innerText = levels[current].challenge;
}

loadLevel();

function submitAnswer() {
    let userAns = document.getElementById("userAnswer").value.toLowerCase();
    let user = JSON.parse(localStorage.getItem("user"));

    if (userAns === levels[current].answer) {
        user.score += levels[current].reward;
        user.badges += 1;
        user.level += 1;
        alert("Correct! Reward earned!");
        localStorage.setItem("user", JSON.stringify(user));
    } else {
        alert("Wrong answer! Try again.");
        return;
    }
}

function nextLevel() {
    if (current < levels.length - 1) {
        current++;
        loadLevel();
    } else {
        alert("Adventure Completed!");
    }
}

function scanImage() {
    let file = document.getElementById("imageInput").files[0];
    document.getElementById("scanResult").innerText =
        "Image uploaded: " + file.name + "\n(AI recognition can be added)";
}
