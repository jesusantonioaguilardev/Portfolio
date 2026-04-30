document.addEventListener("DOMContentLoaded", () => {

    // 🌌 ESTRELLAS DINÁMICAS
    const estrellas = 120;

    for (let i = 0; i < estrellas; i++) {
        const star = document.createElement("div");
        star.classList.add("star");

        const size = Math.random() * 2 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.top = Math.random() * window.innerHeight + "px";
        star.style.left = Math.random() * window.innerWidth + "px";

        star.style.animationDuration = (Math.random() * 4 + 2) + "s";

        document.body.appendChild(star);
    }

    // 🟢 SCROLL SUAVE
    document.querySelectorAll("a[href^='#']").forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute("href"))
                .scrollIntoView({ behavior: "smooth" });
        });
    });

    // ✨ ANIMACIÓN SECCIONES
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    });

    sections.forEach(section => observer.observe(section));

});