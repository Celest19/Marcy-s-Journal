const diceContainer = document.getElementById("diceContainer");
const closeDice = document.getElementById("closeDice");
const rollBtn = document.getElementById("rollBtn");
const d20Wrap = document.getElementById("d20Wrap");
const d20Number = document.getElementById("d20Number");
const diceResultText = document.getElementById("diceResultText");

const d20Messages = {
    1:  "Fallo crítico... el dado rueda fuera de la mesa. Inténtalo de nuevo.",
    2:  "Casi nada sale bien hoy, pero mañana será mejor.",
    3:  "Un pequeño tropiezo, nada que no puedas superar.",
    4:  "Un día tranquilo, sin grandes sorpresas.",
    5:  "Algo se pierde, pero algo más se encuentra.",
    6:  "Una pista aparece en el camino...",
    7:  "Un mensaje inesperado está por llegar.",
    8:  "La suerte empieza a cambiar a tu favor.",
    9:  "Un recuerdo feliz vuelve a tu mente.",
    10: "Justo en el medio... el destino aún no decide.",
    11: "Alguien piensa en ti en este momento.",
    12: "Una risa compartida vale más que mil palabras.",
    13: "El número de la suerte, aunque no lo parezca.",
    14: "Un secreto está a punto de revelarse.",
    15: "Las cosas buenas están por venir.",
    16: "Tu curiosidad te lleva a algo especial.",
    17: "Un aliado inesperado aparece en tu camino.",
    18: "Casi perfecto... solo faltan pequeños detalles.",
    19: "Excelente tirada, la suerte está de tu lado.",
    20: "¡ÉXITO CRÍTICO! Algo maravilloso está por pasar."
};

function openDice() {
    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    diceContainer.classList.add("show");

    d20Number.textContent = "?";
    diceResultText.textContent = "";
    diceResultText.className = "";
    unlockAchievement(
        "dice",
        "dados magicos"
    );
}

rollBtn.addEventListener("click", () => {
    rollBtn.disabled = true;

    d20Wrap.classList.remove("rolling");
    void d20Wrap.offsetWidth;
    d20Wrap.classList.add("rolling");

    let ticks = 0;
    const rollInterval = setInterval(() => {
        d20Number.textContent = 1 + Math.floor(Math.random() * 20);
        ticks++;
        if (ticks > 12) clearInterval(rollInterval);
    }, 60);

    setTimeout(() => {
        clearInterval(rollInterval);

        const result = 1 + Math.floor(Math.random() * 20);
        d20Number.textContent = result;
        diceResultText.textContent = d20Messages[result];

        diceResultText.className = "";
        if (result === 20) diceResultText.classList.add("critical");
        if (result === 1) diceResultText.classList.add("fail");

        rollBtn.disabled = false;
    }, 800);
});

closeDice.addEventListener("click", (e) => {
    e.stopPropagation();
    diceContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");
});