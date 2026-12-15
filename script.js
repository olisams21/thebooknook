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

const quizButton = document.getElementById("quizButton");
const quizResult = document.getElementById("quizResult");

const bookRecommendations = {
"Romance": {
title: "Pride and Prejudice",
author: "Jane Austen"
},
"Fantasy": {
title: "The Hobbit",
author: "J.R.R. Tolkien"
},
"Mystery": {
title: "The Hound of the Baskervilles",
author: "Arthur Conan Doyle"
},
"Thriller": {
title: "Rebecca",
author: "Daphne du Maurier"
},
"Contemporary classic": {
title: "The Great Gatsby",
author: "F. Scott Fitzgerald"
},
"Science Fiction": {
title: "1984",
author: "George Orwell"
}
};

quizButton.addEventListener("click", function() {
const mood = document.getElementById("mood").value;
const genre = document.getElementById("genre").value;

if (mood === "" || genre === "") {
quizResult.textContent = "Please choose both a mood and a genre!";
return;
}

const book = bookRecommendations[genre];

quizResult.innerHTML =
"Your recommended book is <strong>" +
book.title + "</strong> by " + book.author +
"! Happy reading and enjoy!";
});



