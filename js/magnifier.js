const magnifier = document.getElementById("magnifier");
const themeToggle = document.getElementById("theme-toggle");

let magnifierEnabled = true;

// Solo en escritorio
const isDesktop = window.matchMedia("(hover: hover)").matches;

if (isDesktop) {

    document.addEventListener("mousemove", (e) => {
        if (!magnifierEnabled) {
            magnifier.style.display = "none";
            return;
        }

        magnifier.style.display = "block";

        const size = magnifier.offsetWidth / 2;
        magnifier.style.transform =
            `translate(${e.clientX - size}px, ${e.clientY - size}px)`;
    });

    document.addEventListener("mouseleave", () => {
        magnifier.style.display = "none";
    });

    // Toggle lupa al pulsar el botón del modo
    themeToggle.addEventListener("click", () => {
        magnifierEnabled = !magnifierEnabled;
        magnifier.style.display = "none";
    });
}
