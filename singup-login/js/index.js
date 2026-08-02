const username = localStorage.getItem("username");

const welcomeMessage = document.querySelector("#welcomeMessage");

welcomeMessage.textContent = `Welcome ${username}!`;

const logoutBtn = document.querySelector("#logoutBtn");

logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("lopggedIn");
    localStorage.removeItem("username");

    location.href = "login.html";
});