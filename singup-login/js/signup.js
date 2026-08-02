const pass = document.querySelector("#password");
const confPass = document.querySelector("#confirmPassword");
const togglePass = document.querySelectorAll(".togglePassword");
const username = document.querySelector("#username");
const email = document.querySelector("#email");

togglePass.forEach((eye) => {
    eye.addEventListener("click", () => {
        const passBox = eye.parentElement;
        const passInput = passBox.querySelector("input");
        const icon = eye.querySelector("i");

        if (passInput.type === "password") {
            passInput.type = "text";
            icon.classList.replace("fa-eye-slash", "fa-eye");
        } else {
            passInput.type = "password";
            icon.classList.replace("fa-eye", "fa-eye-slash");
        }
    });
});

const singupForm = document.querySelector(".singupForm");

singupForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const username = document.querySelector("#username");
    const email = document.querySelector("#email");
    const passw = document.querySelector("#password");
    const confpassw = document.querySelector("#confirmPassword");
    const terms = document.querySelector("#terms");

    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwValue = passw.value;
    const confpasswValue = confpassw.value;

    const usernameError = document.querySelector("#usernameError");
    const emailError = document.querySelector("#emailError");
    const passwordError = document.querySelector("#passwordError");
    const confirmPasswordError = document.querySelector("#confirmPasswordError");
    const termsError = document.querySelector("#termsBoxError");

    usernameError.textContent = "";
    usernameError.classList.remove("show");
    emailError.textContent = "";
    emailError.classList.remove("show");
    passwordError.textContent = "";
    passwordError.classList.remove("show");
    confirmPasswordError.textContent = "";
    confirmPasswordError.classList.remove("show");
    termsError.textContent = "";
    termsError.classList.remove("show");

    let isValid = true;

    if (!usernameValue.length) {
       usernameError.textContent = "Username is required";
       usernameError.classList.add("show");
       isValid = false;
    }

    if (usernameValue.length < 3) {
       usernameError.textContent = "Username must be at least 3 characters";
       usernameError.classList.add("show");
       isValid = false;
    }
     if (!emailValue) {
        emailError.textContent = "Email is required";
        emailError.classList.add("show");
        isValid = false;
     }

    if (!emailValue.includes("@") || !emailValue.includes(".")) {
        emailError.textContent = "Please enter a valid email";
        emailError.classList.add("show");
        isValid = false;
    }
    if (!passwValue) {
        passwordError.textContent = "Password is required";
        passwordError.classList.add("show");
        isValid = false;
    }
    else if (passwValue.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters";
        passwordError.classList.add("show");
        isValid = false;
    } 
    else if (!/(?=.*[A-Z])(?=.*\d).{8,}$/.test(passwValue)) {
        passwordError.textContent = "Password must contain at least 1 uppercase letter and 1 number.";
        passwordError.classList.add("show");
        isValid = false;
    }
    if (!confpasswValue) {
        confirmPasswordError.textContent = "Please confirm your password";
        confirmPasswordError.classList.add("show");
        isValid = false;
    } 
    else if (passwValue !== confpasswValue) {
        confirmPasswordError.textContent = "Passwords do not match";
        confirmPasswordError.classList.add("show");
        isValid = false;
     } 
     
     if (!terms.checked) {
        termsError.textContent = "You must accept the Terms and Conditions";
        termsError.classList.add("show");
        isValid = false;
     }

     if (isValid) {
        const user = {
            username: usernameValue,
            email: emailValue,
            password: passwValue
        };
        console.log(user);
        localStorage.setItem("user",JSON.stringify(user));
        console.log(localStorage.getItem("user"));
        localStorage.setItem("username", usernameValue);

        const savedUser = JSON.parse(localStorage.getItem("user"));
        console.log(savedUser);
        setTimeout(() => {
            location.href= "index.html";
        }, 200);
     }
})

const usernameLabel = document.querySelector("usernameLabel");
const emailLabel = document.querySelector("#emailLabel");
const passwordLabel = document.querySelector("#passwordLabel");
const confirmPasswordLabel = document.querySelector("#confirmPasswordLabel");

function addLabelFocus(inputId, labelId) {
    const input = document.querySelector(inputId);
    const label = document.querySelector(labelId);

    if (!input || !label) return;

    input.addEventListener("focus", () => {
        label.classList.add("activeLabel");
    });

    input.addEventListener("blur", () => {
        label.classList.remove("activeLabel");
    });

}
 addLabelFocus("#username", "#usernameLabel");
 addLabelFocus("#email", "#emailLabel");
 addLabelFocus("#password", "#passwordLabel");
 addLabelFocus("#confirmPassword", "#confirmPasswordLabel");



