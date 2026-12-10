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
