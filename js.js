const correctPassword = "pequitas";

function checkPassword() {
    const input = document.getElementById("password").value;
    const error = document.getElementById("error");
    const hint = document.getElementById("hint");

    if (input === correctPassword) {
        document.getElementById("step1").classList.add("hidden");
        document.getElementById("loading").classList.remove("hidden");

        setTimeout(() => {
            document.getElementById("loading").classList.add("hidden");
            document.getElementById("final").classList.remove("hidden");
            startRain();
        }, 2500);
    } else {
        error.classList.remove("hidden");
        hint.classList.remove("hidden");
        setTimeout(() => error.classList.add("hidden"), 1500);
    }
}

function startRain() {
    setInterval(() => {
        const el = document.createElement("div");
        el.classList.add("rain");
        el.innerText = "💖 Te amo 💖";

        el.style.left = Math.random() * window.innerWidth + "px";
        el.style.fontSize = (14 + Math.random() * 14) + "px";
        el.style.animationDuration = (3 + Math.random() * 3) + "s";

        document.body.appendChild(el);

        setTimeout(() => el.remove(), 6000);
    }, 300);
}
