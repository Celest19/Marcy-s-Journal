const deskContainer = document.getElementById("deskContainer");
const closeDesk = document.getElementById("closeDesk");

function openDesk() {
    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    deskContainer.classList.add("show");
    unlockAchievement(
        "desk",
        "Escritorio de Marcy"
    );
}

function closeDeskFn() {
    deskContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");
}

document.getElementById("item-book").addEventListener("click", () => {
    deskContainer.classList.remove("show");
    openLibrary();
});

document.getElementById("item-headphones").addEventListener("click", () => {
    deskContainer.classList.remove("show");
    openMusic();
});

document.getElementById("item-photo").addEventListener("click", () => {
    deskContainer.classList.remove("show");
    openShip();
});

document.getElementById("item-map").addEventListener("click", () => {
    closeDeskFn();
});

document.getElementById("item-quill").addEventListener("click", () => {
    deskContainer.classList.remove("show");
    openTodo();
});

document.getElementById("item-dice").addEventListener("click", () => {
    deskContainer.classList.remove("show");
    openDice();
});

document.getElementById("item-frog").addEventListener("click", () => {
    deskContainer.classList.remove("show");
    openFrogFacts();
});

document.getElementById("item-gem").addEventListener("click", () => {
    deskContainer.classList.remove("show");
    openGems();
});

closeDesk.addEventListener("click", (e) => {
    e.stopPropagation();
    closeDeskFn();
});