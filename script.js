// =====================================
// AWAIS DIGITAL PORTFOLIO
// ADVANCED JAVASCRIPT INTERACTIONS
// =====================================


// 1. PRELOADER

window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    setTimeout(() => {
        preloader.classList.add("hide");
    }, 1600);

});


// 2. TYPING ANIMATION

const typingText = document.getElementById("typingText");

const roles = [
    "Social Media Manager.",
    "Digital Marketer.",
    "Graphic Designer.",
    "Video Editor.",
    "Web Developer.",
    "Photographer.",
    "Creative Thinker."
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentRole.length) {

        deleting = true;
        speed = 1500;

    } else if (deleting && charIndex === 0) {

        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

if (typingText) {
    typeEffect();
}


// 3. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {

    revealObserver.observe(element);

});


// 4. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// 5. CUSTOM CURSOR

const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

if (window.matchMedia("(pointer: fine)").matches) {

    let mouseX = 0;
    let mouseY = 0;

    let outlineX = 0;
    let outlineY = 0;

    document.addEventListener("mousemove", (event) => {

        mouseX = event.clientX;
        mouseY = event.clientY;

        cursorDot.style.left = mouseX + "px";
        cursorDot.style.top = mouseY + "px";

    });

    function animateCursor() {

        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;

        cursorOutline.style.left = outlineX + "px";
        cursorOutline.style.top = outlineY + "px";

        requestAnimationFrame(animateCursor);

    }

    animateCursor();

    document.querySelectorAll("a, button, .service-card").forEach(item => {

        item.addEventListener("mouseenter", () => {

            cursorOutline.style.width = "55px";
            cursorOutline.style.height = "55px";

        });

        item.addEventListener("mouseleave", () => {

            cursorOutline.style.width = "35px";
            cursorOutline.style.height = "35px";

        });

    });

}


// 6. LIVE LOCAL CLOCK

function updateClock() {

    const clock = document.getElementById("liveClock");

    if (!clock) return;

    const now = new Date();

    clock.textContent = now.toLocaleTimeString("en-PK", {
        hour12: true,
        timeZone: "Asia/Karachi"
    });

}

updateClock();

setInterval(updateClock, 1000);


// 7. ACTIVE NAVIGATION

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-menu a");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + entry.target.id) {

                    link.classList.add("active");

                }

            });

        }

    });

}, {
    threshold: 0.35
});

sections.forEach(section => {

    sectionObserver.observe(section);

});


// 8. CONSOLE MESSAGE

console.log(
    "%c AWAIS PORTFOLIO ",
    "background:#17263d;color:#c0cad9;padding:12px;font-size:18px;font-weight:bold;"
);

console.log("Portfolio successfully initialized.");