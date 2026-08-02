const loginForm = document.querySelector(".LoginForm");

const eyeIcon = document.querySelector("#eyeIcon");
const password = document.querySelector("#password");

eyeIcon.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        eyeIcon.classList.remove("fa-eye-slash");
        eyeIcon.classList.add("fa-eye");
    } else {
        password.type = "password";
        eyeIcon.classList.remove("fa-eye");
        eyeIcon.classList.add("fa-eye-slash")
    }
})

loginForm.addEventListener("submit", (e) => { 
    e.preventDefault();

    const username = document.querySelector("#username");
    const password = document.querySelector("#password");

    const usernameValue = username.value.trim();
    const passwordValue = password.value;

const usernameError = document.querySelector("#usernameError");
const passwordError = document.querySelector("#passwordError");
const loginError = document.querySelector("#loginError");

usernameError.textContent = "";
usernameError.classList.remove("show");
passwordError.textContent = "";
passwordError.classList.remove("show");
loginError.textContent = "";
loginError.classList.remove("show");

let isValid = true;

if (!usernameValue) {
    usernameError.textContent = "Username is required";
    usernameError.classList.add("show");
    isValid = false;
} else if (usernameValue.length < 3) {
    usernameError.textContent = "Username must be at least 3 characters";
    usernameError.classList.add("show");
    isValid = false;
}
if (!passwordValue) {
    passwordError.textContent = "Password is required";
    passwordError.classList.add("show");
    isValid = false;
} else if (passwordValue.length < 8) {
    passwordError.textContent = "Password must be at least 8 characters";
    passwordError.classList.add("show");
    isValid = false;
} else if(!/(?=.*[A-Z])(?=.*\d).{8,}$/.test(passwordValue)) {
        passwordError.textContent = "Password must contain at least 1 uppercase letter and 1 number.";
        passwordError.classList.add("show");
        isValid = false;
}

if (!isValid) {
    return;
};

const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    loginError.textContent = "No account found.";
    loginError.classList.add("show");
    return;
}
if (usernameValue === user.username && passwordValue === user.password) {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("username", usernameValue);
    setTimeout(() => {
        location.href = "/index.html";
    }, 1000);
} else {
    loginError.textContent = "Username or Password is incorrect";
    loginError.classList.add("show");
    password.value = "";
} })

const username = document.querySelector("#username");
const usernameLabel = document.querySelector("#usernameLabel");

username.addEventListener("focus", () => {
    usernameLabel.classList.add("activeLabel");
})

username.addEventListener("blur", () => {
    usernameLabel.classList.remove("activeLabel");
})


const passwordLabel = document.querySelector("#passwordLabel");

password.addEventListener("focus", () => {
    passwordLabel.classList.add("activeLabel");
})

password.addEventListener("blur", () => {
    passwordLabel.classList.remove("activeLabel");
});



