const bessieContainer = document.getElementById("bessieContainer");
const closeBessie = document.getElementById("closeBessie");
const bessieHidden = document.getElementById("bessieHidden");
const bessieResult = document.getElementById("bessieResult");

function openBessie() {
    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    bessieContainer.classList.add("show");

    bessieHidden.classList.remove("found");
    bessieResult.textContent = "";
}

bessieHidden.addEventListener("click", () => {
    if (bessieHidden.classList.contains("found")) return;

    bessieHidden.classList.add("found");
    bessieResult.textContent = "¡La encontraste! Hop Pop estaría orgulloso.";

    if (typeof unlockAchievement === "function") {
        unlockAchievement("bessie", "Encontraste a Bessie");
    }
});

closeBessie.addEventListener("click", (e) => {
    e.stopPropagation();
    bessieContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");
});