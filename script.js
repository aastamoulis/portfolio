/* Active navbar */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

let isClickScrolling = false;

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        isClickScrolling = true;
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
        clearTimeout(window.scrollTimeout);
        window.scrollTimeout = setTimeout(() => {
           isClickScrolling = false; 
        }, 700);
    });
});

function updateActiveLink() {
    if (isClickScrolling) return;
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 130;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom) {
                current = section.id;
            }
    });
    if (window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5) {
            current = "contact";
        }
        navLinks.forEach(link => {
            link.classList.remove("active");
            if(link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }
        });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();


/* Contact form */
const contactForm = document.querySelector("#contactForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const messageError = document.querySelector("#messageError");
const formMessage = document.querySelector("#formMessage");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isMessageValid)  {
        return;
    }
    const templateParams = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        message: messageInput.value.trim(),
    };
    emailjs.send (
        "service_flo3a1i",
        "template_kqtozb8",
        templateParams
    )
    .then(() => {
    formMessage.textContent = "Message sent successfully!";
    formMessage.classList.add("success");
    contactForm.reset();
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    setTimeout(() => {
        formMessage.classList.add("fade-out");
    }, 3000);
    setTimeout(() => {
        formMessage.textContent = "";
        formMessage.classList.remove("success", "fade-out");
    }, 3500);
})

.catch((error) => {
    console.log(error);
    formMessage.classList.remove("success", "fade-out");
    formMessage.textContent = "Something went wrong. Please try again.";
});
});

const validateName = () => {
    const value = nameInput.value.trim();
    if (!value) {
        nameError.textContent = "Please enter your name.";
        return false;
    }
    if (value.length < 2) {
        nameError.textContent = "Name must be at least 2 characters.";
        return false;
    }
    nameError.textContent = "";
    return true;
}

const validateEmail = () => {
    const value = emailInput.value.trim();
    if (!value) {
        emailError.textContent = "Please enter your email.";
        return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
        emailError.textContent = "Please enter a valid email address";
        return false;
    }
    emailError.textContent = "";
    return true;
}

const validateMessage = () => {
    const value = messageInput.value.trim();
    if (!value) {
        messageError.textContent = "Please enter your message.";
        return false;
    }
    if (value.length < 5) {
        messageError.textContent = "Message must be at least 5 characters.";
        return false;
    }
    messageError.textContent = "";
    return true;
}

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);

const hamburger = document.querySelector("#hamburger");
const mobileMenu = document.querySelector("#mobileMenu");


hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
});

mobileMenu.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
        mobileMenu.classList.remove("active");
    }
});

document.addEventListener("click", (event) => {
    if (!mobileMenu.contains(event.target) && !hamburger.contains(event.target)) {
        mobileMenu.classList.remove("active");
    }
})