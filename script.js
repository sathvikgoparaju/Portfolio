
// Mobile navigation

function toggleMenu() {
    const navLinks = document.getElementById("nav-links");

    navLinks.classList.toggle("show");
}

// Close menu after clicking a navigation link

document.querySelectorAll("#nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("nav-links").classList.remove("show");
    });
});

// Scroll animations

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".section, .project-card, .skill-card, .hero-content"
).forEach(element => {

    element.classList.add("hidden");
    observer.observe(element);

});
