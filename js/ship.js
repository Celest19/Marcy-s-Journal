const shipContainer = document.getElementById("shipContainer");
const closeShip = document.getElementById("closeShip");

function openShip() {
    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    shipContainer.classList.add("show");
    unlockAchievement(
    "ship",
    "🚢 Navegando Juntas"
);
}

closeShip.addEventListener("click", (e) => {
    e.stopPropagation();
    shipContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");
});