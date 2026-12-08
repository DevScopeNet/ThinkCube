// Think³ - Main JavaScript

document.addEventListener("DOMContentLoaded", () => {
    console.log("Think³ website loaded successfully!");

    const currentYear = new Date().getFullYear();
    const footer = document.querySelector("footer");

    if (footer) {
        footer.innerHTML = `
            Think³ — Explore. Think. Solve.
            © ${currentYear}
        `;
    }
});
