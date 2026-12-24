
document.addEventListener("DOMContentLoaded", function () {

    const envelope = document.getElementById("envelope");
    const openBtn = document.getElementById("openBtn");
    const message = document.getElementById("message");
    const bouquet = document.getElementById("bouquet");

    // Check if the required elements exist
    if (!envelope || !openBtn || !message) {
        alert("Error: Please check your HTML element IDs.");
        return;
    }

    // Button click event
    openBtn.addEventListener("click", function () {

        // Open envelope
        envelope.classList.add("open");

        // Hide the button
        openBtn.style.display = "none";

        // Show Christmas letter
        setTimeout(function () {
            message.style.display = "block";

            message.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 1000);

        // Animate pink lily bouquet
        setTimeout(function () {
            if (bouquet) {
                bouquet.classList.add("bloom");
            }
        }, 2500);

    });

    // Create falling snow
    const snow = document.querySelector(".snow");

    if (snow) {
        for (let i = 0; i < 60; i++) {

            const flake = document.createElement("div");

            flake.className = "flake";
            flake.textContent = "❄";

            flake.style.left = Math.random() * 100 + "%";
            flake.style.fontSize = (Math.random() * 10 + 10) + "px";
            flake.style.animationDuration = (Math.random() * 5 + 5) + "s";
            flake.style.animationDelay = Math.random() * 5 + "s";

            snow.appendChild(flake);
        }
    }

});
