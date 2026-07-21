const gemsContainer = document.getElementById("gemsContainer");
const closeGems = document.getElementById("closeGems");
const gemsCounter = document.getElementById("gemsCounter");

let gemsFound = 0;
const totalGems = 3;

function openGems() {
    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    gemsContainer.classList.add("show");
}

document.querySelectorAll(".gemSpot").forEach(gem => {
    gem.addEventListener("click", () => {
        if (gem.classList.contains("found")) return;

        gem.classList.add("found");
        gemsFound++;

        gemsCounter.textContent = `${gemsFound} / ${totalGems} gemas encontradas`;

        if (gemsFound === totalGems) {
            if (typeof unlockAchievement === "function") {
                unlockAchievement("gems", "Encontraste las tres gemas");
            }

            setTimeout(() => {
                gemsContainer.classList.remove("show");
                openScroll("¡Las tres gemas brillan juntas!\n\nAzul, verde y rosa... cada una representa algo distinto de nuestra amistad.");
            }, 900);
        }
    });
});

closeGems.addEventListener("click", (e) => {
    e.stopPropagation();
    gemsContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");
});