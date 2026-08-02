/* =================================================
/  SMOOTH SCROLL
==================================================*/

const navLinks = document.querySelectorAll(".nav-links a");
navLinks.forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const targetSection = document.querySelector(this.getAttribute("href"));
        targetSection.scrollIntoView({
            behavior: "smooth"
        });
    });
});

/* =================================================
/  ANIMATED COUNTERS
==================================================*/

const counters = document.querySelectorAll(".counter");
const startCounter = (counter) => {
    const target = Number(counter.dataset.target);
    let current = 0;
    const increment = target / 100;
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            counter.innerText = Math.ceil(current);
            requestAnimationFrame(updateCounter);
        } else {
            if (target === 24) {
                counter.innerText = target + "/" + "7";
            } else {
            counter.innerText = target + "+";
        }
    }};
    updateCounter();
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounter(entry.target);
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});
counters.forEach(counter => {
    observer.observe(counter);
});

/* =================================================
/  ACTIVE NAVBAR
==================================================*/

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
    let currentSection = "";
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 5) {
        currentSection = "contact"
    } else {
    sections.forEach(section => {
        let sectionTop = section.offsetTop - 120;
        if (section.id === "why-us") {
            sectionTop -= 150;
        }
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
    }
})};
if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) {
    currentSection = "contact";
}
navItems.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + currentSection) {
        link.classList.add("active");
    }
});
});

/* =================================================
/  PROJECT CARDS
==================================================*/

const projectCards = document.querySelectorAll(".project-card");
const projectObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        projectCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add("show");
            }, index * 150);
        });
        projectObserver.unobserve(entries[0].target);
    }
}, {
    threshold: 0.3
});
projectObserver.observe(document.querySelector("#projects"));

/* =================================================
/  CONTACT VALIDATION FORM
==================================================*/

const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const newsletterForm = document.querySelector("#newsletterForm");
const newsletterEmail = document.querySelector("#newsletterEmail");
const newsletterError = document.querySelector("#newsletterError");

const clearErrors = () => {
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
};
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();
    let isValid = true;
    //NAME VALIDATION//
    const name = nameInput.value.trim();
    if (!name) {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    } else if (name.length < 2) {
        nameError.textContent = "Name must be at least 2 characters.";
        isValid = false;
    }
    //EMAIL VALIDATION//
    const email = emailInput.value.trim();
    if (!email) {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } else if (!emailRegex.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }
    //MESSAGE VALIDATION//
    const message = messageInput.value.trim();
    if (!message) {
        messageError.textContent = "Please enter your message";
    isValid = false;
    } else if (message.length > 500) {
        messageError.textContent = "Message cannot exceed 500 characters";
        isValid = false;
    }

    //SUCCES VALIDATION//*
    if (!isValid) return;
    emailjs.send("greensoft_service", "template_kqtozb8", {
        name: name,
        email: email,
        message: message
    })
    .then(() => {
        console.log("Form submitted succesfully.");
    contactForm.reset();
    })
    .catch((error) => {
        console.error("Email failed:", error);
    });
});

newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    newsletterError.textContent = "";
    const email = newsletterEmail.value.trim();

    if(!email) {
        newsletterError.textContent = "Please enter your email.";
        newsletterError.style.color = "#e74c3c"
        return;
    }
    if (!emailRegex.test(email)) {
        newsletterError.textContent = "Please enter a valid email address.";
        newsletterError.style.color = "#e74c3c"
        return;
    }

    emailjs.send("greensoft_service", "template_kqtozb8", {
        email: email
    })
    .then(() => {
        newsletterError.textContent = "Thank you for subscribing to our newsletter!";
        newsletterError.style.color = "#28a745";
        newsletterForm.reset();
    })
    .catch((error) => {
        newsletterError.textContent = "Failed to subscribe. Please try again.";
        newsletterError.style.color = "#e74c3c";
        console.error(error);
    });
});

/* =================================================
/  MOBILE NAV LINKS
==================================================*/

const menuToogle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".nav-links");

menuToogle.addEventListener("click", () => {
    mobileNav.classList.toggle("active");
});
const mobileLinks = document.querySelectorAll(".nav-links a");

    mobileLinks.forEach(link => {
        link.addEventListener("click", ()=> {
            mobileNav.classList.remove("active");
        });
    });