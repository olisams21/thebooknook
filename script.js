const loginOverlay = document.getElementById("loginOverlay");
const closeLogin = document.getElementById("closeLogin");

document.querySelectorAll(".navbar a").forEach(link => {
if (link.textContent.trim() === "Log In") {
link.addEventListener("click", function(event) {
event.preventDefault();
loginOverlay.classList.add("active");
});
}
});

closeLogin.addEventListener("click", function() {
loginOverlay.classList.remove("active");
});
const typingText = document.getElementById("typing-text");

const phrases = [
"Find your next favourite read.",
"A story to fall in love with.",
"A world to get lost in.",
"Your next favourite character."
];

let phraseIndex = 0;
let letterIndex = 0;

function typeWords() {
if (letterIndex < phrases[phraseIndex].length) {
typingText.textContent += phrases[phraseIndex].charAt(letterIndex);
letterIndex++;
setTimeout(typeWords, 80);
} else {
setTimeout(() => {
typingText.textContent = "";
letterIndex = 0;
phraseIndex = (phraseIndex + 1) % phrases.length;
typeWords();
}, 2000);
}
}

typeWords();

