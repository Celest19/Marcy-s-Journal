const battleContainer = document.getElementById("battleContainer");
const monsterWrap = document.getElementById("monsterWrap");
const healthBarInner = document.getElementById("healthBarInner");
const healthLabel = document.getElementById("healthLabel");
const attackBtn = document.getElementById("attackBtn");
const closeBattle = document.getElementById("closeBattle");
const battleTitle = document.getElementById("battleTitle");

let monsterHP = 100;
let battleVictoryMessage = "";

function startBattle(victoryMessage, title) {
    monsterHP = 100;
    battleVictoryMessage = victoryMessage;
    battleTitle.textContent = title || "Un monstruo bloquea el camino...";

    monsterWrap.classList.remove("defeated");
    monsterWrap.style.opacity = "1";
    monsterWrap.style.transform = "scale(1)";

    healthBarInner.style.width = "100%";
    healthLabel.textContent = "100 / 100";
    attackBtn.disabled = false;

    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    battleContainer.classList.add("show");
}

attackBtn.addEventListener("click", () => {
    const damage = 12 + Math.floor(Math.random() * 10);
    monsterHP = Math.max(0, monsterHP - damage);

    healthBarInner.style.width = monsterHP + "%";
    healthLabel.textContent = monsterHP + " / 100";

    monsterWrap.classList.remove("hit");
    void monsterWrap.offsetWidth;
    monsterWrap.classList.add("hit");

    if (monsterHP <= 0) {
        attackBtn.disabled = true;
        monsterWrap.classList.add("defeated");

        unlockAchievement(
        "battle",
        "Vencedor de los Bosques Oscuros"
    );

        setTimeout(() => {
            battleContainer.classList.remove("show");
            openScroll(battleVictoryMessage);
        }, 700);
    }
});

closeBattle.addEventListener("click", (e) => {
    e.stopPropagation();
    battleContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");
});