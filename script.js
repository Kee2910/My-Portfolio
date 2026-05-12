/* =========================
   MOBILE MENU TOGGLE
========================= */

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.onclick = () => {
    navbar.classList.toggle("active");
};

/* =========================
   CLOSE MENU WHEN CLICK LINK
========================= */

document.querySelectorAll(".navbar a").forEach(link => {
    link.onclick = () => {
        navbar.classList.remove("active");
    };
});

/* =========================
   TYPING TEXT ANIMATION
========================= */

const words = [
    "Web Developer",
    "BCA Student",
    "Frontend Learner",
    "Creative Designer"
];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = "";
let currentLetters = "";

const typingText = document.querySelector(".typing-text");

function type() {

    if (wordIndex < words.length) {

        currentWord = words[wordIndex];
        currentLetters = currentWord.slice(0, ++letterIndex);

        typingText.textContent = currentLetters;

        if (currentLetters.length === currentWord.length) {

            setTimeout(deleteText, 1500);
            return;
        }
    }

    setTimeout(type, 120);
}

function deleteText() {

    currentLetters = currentWord.slice(0, --letterIndex);

    typingText.textContent = currentLetters;

    if (currentLetters.length === 0) {

        wordIndex++;

        if (wordIndex === words.length) {
            wordIndex = 0;
        }

        setTimeout(type, 300);
        return;
    }

    setTimeout(deleteText, 80);
}

type();

/* =========================
   HEADER SHADOW ON SCROLL
========================= */

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    header.classList.toggle("sticky", window.scrollY > 50);

});

/* =========================
   SMOOTH ACTIVE NAV LINK
========================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.onscroll = () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }

    });

};

/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements = document.querySelectorAll(
    ".skill-box, .project-box, .certificate-box, .internship-box, .contact-box"
);

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {

        const revealTop = el.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";

        }

    });
}

revealElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(50px)";
    el.style.transition = "all 0.8s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* =========================
   CURRENT YEAR AUTO UPDATE
========================= */

const footerText = document.querySelector(".footer-text p");

if (footerText) {

    const year = new Date().getFullYear();

    footerText.innerHTML =
        `© ${year} Keerthana S | Web Developer Portfolio`;

}