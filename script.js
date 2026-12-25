function showPage(id) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
    window.scrollTo(0, 0);
}

// 3D photo movement using mouse
document.querySelectorAll(".photo-frame").forEach(frame => {

    frame.addEventListener("pointermove", event => {
        if (event.pointerType !== "mouse") return;

        const rect = frame.getBoundingClientRect();

        const x = (event.clientX - rect.left) /
            rect.width - 0.5;

        const y = (event.clientY - rect.top) /
            rect.height - 0.5;

        frame.style.animation = "none";

        frame.style.transform =
            `rotateY(${x * 35}deg)
             rotateX(${-y * 35}deg)
             scale(1.05)`;
    });

    frame.addEventListener("pointerleave", () => {
        frame.style.transform = "";
        frame.style.animation = "";
    });
});

// Falling snow and golden sparkles
function createSnow() {
    const snow = document.getElementById("snow");
    const flake = document.createElement("span");

    const symbols = ["❄", "✦", "✧", "•"];

    flake.className = "snowflake";
    flake.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    flake.style.left = Math.random() * 100 + "vw";
    flake.style.fontSize = 8 + Math.random() * 18 + "px";
    flake.style.opacity = 0.3 + Math.random() * 0.7;

    if (flake.textContent === "✦") {
        flake.style.color = "#ffda83";
    }

    const duration = 5 + Math.random() * 6;

    flake.style.animationDuration = duration + "s";

    snow.appendChild(flake);

    setTimeout(() => flake.remove(), duration * 1000);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(createSnow, 180);
}