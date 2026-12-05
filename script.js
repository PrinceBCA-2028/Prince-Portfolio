/* =============================================
   Prince Maurya — Portfolio JavaScript
============================================= */

// ── Contact Details ──────────────────────────
const whatsappNumber = "918979498310";
const myEmail        = "prince.maurya.bca@gmail.com";

// ── DOM References ────────────────────────────
const nameInput    = document.getElementById("visitorName");
const messageInput = document.getElementById("visitorMessage");
const hamburger    = document.getElementById("hamburger");
const navLinks     = document.getElementById("navLinks");

/* =============================================
   1. Typewriter Effect
============================================= */
const roles = [
    "Full Stack Developer",
    "Problem Solver",
    "Web Developer",
    "Software Engineer",
];

let roleIndex  = 0;
let charIndex  = 0;
let isDeleting = false;
const typeEl   = document.getElementById("typewriter");

function typeWriter() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typeEl.textContent = currentRole.slice(0, charIndex - 1);
        charIndex--;
    } else {
        typeEl.textContent = currentRole.slice(0, charIndex + 1);
        charIndex++;
    }

    // Finished typing
    if (!isDeleting && charIndex === currentRole.length) {
        setTimeout(() => { isDeleting = true; }, 1800);
    }

    // Finished deleting
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex  = (roleIndex + 1) % roles.length;
    }

    const speed = isDeleting ? 60 : 100;
    setTimeout(typeWriter, speed);
}

typeWriter();

/* =============================================
   2. Hamburger Menu Toggle
============================================= */
hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("open");
        navLinks.classList.remove("open");
    });
});

/* =============================================
   3. Active Nav Link on Scroll
============================================= */
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

function setActiveNav() {
    let current = "";
    const scrollY = window.scrollY;

    sections.forEach(section => {
        const top    = section.offsetTop - 90;
        const height = section.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
}

/* =============================================
   4. Navbar Shadow on Scroll
============================================= */
const header = document.querySelector("header");

function handleScroll() {
    if (window.scrollY > 20) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
    setActiveNav();
}

window.addEventListener("scroll", handleScroll);

/* =============================================
   5. Scroll Reveal Animation
============================================= */
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 80) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // Run once on load

/* =============================================
   6. WhatsApp Button
============================================= */
document.getElementById("whatsappBtn").addEventListener("click", function () {
    const name    = nameInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !message) {
        alert("Please enter your name and message!");
        return;
    }

    const fullMessage =
        `Hello Prince Maurya!\n\n` +
        `My Name: ${name}\n\n` +
        `Message: ${message}`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(fullMessage)}`;

    window.open(whatsappURL, "_blank");
});

/* =============================================
   7. Email Button
============================================= */
document.getElementById("emailBtn").addEventListener("click", function () {
    const name    = nameInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !message) {
        alert("Please enter your name and message!");
        return;
    }

    const subject = `Portfolio Contact from ${name}`;
    const body    =
        `Hello Prince Maurya,\n\n` +
        `My Name: ${name}\n\n` +
        `Message: ${message}`;

    const emailURL =
        `mailto:${myEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = emailURL;
});
