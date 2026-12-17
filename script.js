document.addEventListener("DOMContentLoaded", () => {
    // Knapp för att scrolla till toppen
    const topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.id = "topBtn";
    topBtn.textContent = "⬆ Till toppen";
    document.body.appendChild(topBtn);

    topBtn.addEventListener("click", () => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });

    window.addEventListener("scroll", () => {
        topBtn.style.display = window.scrollY > 300 ? "block" : "none";
    });
});
