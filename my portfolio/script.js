function goToContact() {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

/* DARK MODE */
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

/* SCROLL ANIMATION */
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    const trigger = window.innerHeight * 0.85;

    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < trigger) {
            sec.style.opacity = 1;
            sec.style.transform = "translateY(0)";
        }
    });
});