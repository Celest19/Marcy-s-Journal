const progressFill =
document.getElementById("progressFill");

const achievementCounter =
document.getElementById("achievementCounter");

const achievementPopup =
document.getElementById("achievementPopup");

const achievementTitle =
document.getElementById("achievementTitle");

const scrollContainer = document.getElementById("scrollContainer");
const scrollText = document.getElementById("scrollText");
const closeScroll = document.getElementById("closeScroll");

//========================
// LOGROS (con persistencia)
//========================
// "campfire" SÍ está aquí, como logro #13. Pero para poder
// ENTRAR a la fogata solo hacen falta los otros 12 (ver
// otherAchievementsComplete()) — así se evita el candado
// circular de antes, donde el cofre pedía los 13 logros
// pero "campfire" solo se podía lograr entrando a la fogata,
// que a su vez pedía el cofre ya desbloqueado.

const savedAchievements = JSON.parse(localStorage.getItem("amphibia-achievements"));

const achievements = savedAchievements || {
    library: false,
    battle: false,
    music: false,
    ship: false,
    desk: false,
    dice: false,
    gems: false,
    puzzle: false,
    goldenfrogs: false,
    bessie: false,
    curio: false,
    firefly: false,
    campfire: false,
};

let chestUnlocked = localStorage.getItem("amphibia-chest") === "true";

// Mensaje mientras el cofre sigue bloqueado
const defaultScrollMessage =
`El antiguo cofre permanece sellado.

Parece reaccionar a los grandes
logros de los exploradores.

Quizás aún quedan secretos
por descubrir en Amphibia...`;

// Mensaje final del cofre
const finalChestMessage =
`🏆 EL MAYOR TESORO

Exploraste cada rincón de este pequeño mundo y descubriste todos sus secretos.

Dentro del cofre no había oro ni antiguas reliquias. El verdadero tesoro fue el tiempo, la dedicación y el cariño invertidos para crear esta aventura.

Cada detalle, cada idea y cada línea de código fueron hechos pensando en ti.

Gracias por acompañarme en este viaje.

Feliz cumpleaños, Karen. ❤️`;

let scrollMessage = defaultScrollMessage;
let scrollIndex = 0;
let scrollTypingTimeout = null;


//========================
// DESBLOQUEAR LOGROS
//========================

function updateProgress(){

    const unlocked =
        Object.values(achievements)
        .filter(a=>a).length;

    const total =
        Object.keys(achievements).length;

    achievementCounter.textContent =
        unlocked + "/" + total;

    progressFill.style.width =
        (unlocked/total*100)+"%";

}

function unlockAchievement(id,title){

    if(achievements[id]) return;

    achievements[id]=true;

    localStorage.setItem("amphibia-achievements", JSON.stringify(achievements));

    updateProgress();

    showAchievement(title);

    checkChest();

}
function showAchievement(title){

    achievementTitle.textContent=title;

    achievementPopup.classList.add("show");

    setTimeout(()=>{

        achievementPopup.classList.remove("show");

    },3500);

}


//========================
// ¿SE PUEDE ENTRAR A LA FOGATA? (solo los otros 12, sin contar "campfire")
//========================

function otherAchievementsComplete(){

    return Object.keys(achievements)
        .filter(key => key !== "campfire")
        .every(key => achievements[key]);

}


//========================
// REVISAR EL COFRE (los 13, incluyendo "campfire")
//========================

function checkChest(){

    const completed = Object.values(achievements).every(a => a);

    if(completed && !chestUnlocked){

        chestUnlocked = true;
        localStorage.setItem("amphibia-chest", "true");

        showAchievement("El Cofre Antiguo se ha desbloqueado");
        chestIcon.classList.add("glow");
    }

}


//========================
// ABRIR COFRE
//========================

chestIcon.addEventListener("click", () => {

    if(chestUnlocked){
        openScroll(finalChestMessage);
    }else{
        openScroll(defaultScrollMessage);
    }

});


//========================
// PERGAMINO
//========================

function openScroll(customMessage) {

    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");

    scrollContainer.classList.add("show");

    scrollMessage = customMessage || defaultScrollMessage;

    scrollText.innerHTML = "";
    scrollIndex = 0;

    scrollTypeWriter();

}

function scrollTypeWriter() {

    if(scrollIndex < scrollMessage.length){

        const char = scrollMessage.charAt(scrollIndex);

        scrollText.innerHTML +=
            char === "\n" ? "<br>" : char;

        scrollIndex++;

        scrollTypingTimeout =
            setTimeout(scrollTypeWriter,35);

    }

}

closeScroll.addEventListener("click",(e)=>{

    e.stopPropagation();

    closeScrollFn();

});

function closeScrollFn(){

    clearTimeout(scrollTypingTimeout);

    scrollContainer.classList.remove("show");

    setTimeout(()=>{

        scrollText.innerHTML = "";

        scrollIndex = 0;

    },500);

    mapContainer.classList.add("show");
    chestIcon.classList.add("show");

}

updateProgress();

if (chestUnlocked) {
    chestIcon.classList.add("glow");
}
//if(checkChest){};//