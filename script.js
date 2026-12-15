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
author: "Jane Austen",
mood: "romantic",
description: "A charming story of love, relationships and misunderstandings."
},
"Fantasy": {
title: "The Hobbit",
author: "J.R.R. Tolkien",
mood: "adventurous",
description: "An exciting fantasy adventure full of magical creatures and unexpected journeys."
},
"Mystery": {
title: "The Hound of the Baskervilles",
author: "Arthur Conan Doyle",
mood: "mysterious",
description: "A gripping detective mystery filled with clues and secrets."
},
"Thriller": {
title: "Rebecca",
author: "Daphne du Maurier",
mood: "mysterious",
description: "A suspenseful gothic story filled with secrets and psychological tension."
},
"Contemporary classic": {
title: "The Great Gatsby",
author: "F. Scott Fitzgerald",
mood: "thoughtful",
description: "A thought-provoking story about love, wealth and ambition."
},
"Science Fiction": {
title: "1984",
author: "George Orwell",
mood: "thoughtful",
description: "A powerful dystopian novel exploring control, freedom and society."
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

const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginSubmit = document.getElementById("loginSubmit");
const signUpLink = document.getElementById("signUpLink");
const loginMessage = document.getElementById("loginMessage");
const accountPrompt = document.getElementById("accountPrompt");

let isSignUpMode = false;

loginSubmit.addEventListener("click", function() {
const email = loginEmail.value.trim();
const password = loginPassword.value;

if (email === "" || password === "") {
loginMessage.textContent = "Please enter your email and password.";
} else if (!email.includes("@")) {
loginMessage.textContent = "Please enter a valid email address.";
} else if (password.length < 6) {
loginMessage.textContent = "Your password must be at least 6 characters.";
} else if (isSignUpMode) {
loginMessage.textContent = "Your demo account has been created! Welcome to The Book Nook!";
isSignUpMode = false;
loginSubmit.textContent = "Log In";
accountPrompt.innerHTML = `Already have an account? <a href="#" id="signUpLink">Sign Up</a>`;
} else {
loginMessage.textContent = "Welcome back to The Book Nook! You are now logged in.";
}
});

accountPrompt.addEventListener("click", function(event) {
if (event.target.id === "signUpLink") {
event.preventDefault();
isSignUpMode = true;
loginSubmit.textContent = "Create Account";
accountPrompt.textContent = "Create your free Book Nook account!";
loginMessage.textContent = "Enter your email and choose a password.";
}

});
let savedBooks = [];

try {
savedBooks = JSON.parse(localStorage.getItem("myReadingList")) || [];
} catch (error) {
savedBooks = [];
}

const readingList = document.getElementById("readingList");

function displayReadingList() {
readingList.innerHTML = "";

if (savedBooks.length === 0) {
readingList.textContent = "You haven't added any books yet!";
return;
}

savedBooks.forEach(function(book, index) {
const bookItem = document.createElement("div");
bookItem.className = "saved-book";

const bookName = document.createElement("span");
bookName.textContent = book.title + " by " + book.author;

const removeButton = document.createElement("button");
removeButton.textContent = "Remove";

removeButton.addEventListener("click", function() {
savedBooks.splice(index, 1);
localStorage.setItem("myReadingList", JSON.stringify(savedBooks));
displayReadingList();
});

bookItem.appendChild(bookName);
bookItem.appendChild(removeButton);
readingList.appendChild(bookItem);
});
}
let savedBooks = JSON.parse(localStorage.getItem("myReadingList")) || [];

const readingList = document.getElementById("readingList");

function displayReadingList() {
readingList.innerHTML = "";

if (savedBooks.length === 0) {
readingList.innerHTML = "<p>You haven't added any books yet!</p>";
return;
}

savedBooks.forEach(function(book, index) {
const card = document.createElement("div");
card.className = "saved-book";

const title = document.createElement("p");
title.textContent = book.title + " by " + book.author;

const removeButton = document.createElement("button");
removeButton.textContent = "Remove";

removeButton.addEventListener("click", function() {
savedBooks.splice(index, 1);
localStorage.setItem("myReadingList", JSON.stringify(savedBooks));
displayReadingList();
});

card.appendChild(title);
card.appendChild(removeButton);
readingList.appendChild(card);
});
}

document.querySelector(".book-grid").addEventListener("click", function(event) {
if (!event.target.matches(".add-to-list")) {
return;
}

const bookCard = event.target.closest(".book-card");
const title = bookCard.querySelector("h3").textContent;
const author = bookCard.querySelector("p").textContent;

const alreadySaved = savedBooks.some(function(book) {
return book.title === title;
});

if (alreadySaved) {
alert("This book is already in your reading list!");
return;
}

savedBooks.push({ title: title, author: author });

localStorage.setItem("myReadingList", JSON.stringify(savedBooks));

displayReadingList();

alert(title + " has been added to your reading list!");
});

displayReadingList();
