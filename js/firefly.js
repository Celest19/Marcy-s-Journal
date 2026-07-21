const fireflyContainer = document.getElementById("fireflyContainer");
const closeFirefly = document.getElementById("closeFirefly");
const fireflyMessage = document.getElementById("fireflyMessage");

let discoveredFireflies = new Set();
const totalFireflies = document.querySelectorAll(".firefly").length;

function openFirefly() {
    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    fireflyContainer.classList.add("show");
}

document.querySelectorAll(".firefly").forEach((firefly, index) => {
    firefly.addEventListener("mouseenter", () => {
        fireflyMessage.textContent = firefly.dataset.msg;
        fireflyMessage.classList.add("show");

        firefly.classList.add("discovered");
        discoveredFireflies.add(index);

        if (discoveredFireflies.size === totalFireflies) {
            if (typeof unlockAchievement === "function") {
                unlockAchievement("firefly", "Descubriste todos los mensajes secretos");
            }
        }
    });

    firefly.addEventListener("mouseleave", () => {
        fireflyMessage.classList.remove("show");
    });
});

closeFirefly.addEventListener("click", (e) => {
    e.stopPropagation();
    fireflyContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");
});