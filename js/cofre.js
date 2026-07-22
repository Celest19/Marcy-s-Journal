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
// NOTA: "campfire" ya NO va aquí. Antes generaba un candado
// circular: la fogata pedía el cofre desbloqueado, el cofre
// pedía los 13 logros, y "campfire" (el 13o) solo se podía
// completar... entrando a la fogata. Imposible de resolver.
//
// Ahora: estos 12 logros desbloquean el ACCESO a la fogata.
// Escuchar la historia final (dentro de la fogata) es el
// paso 13, y ese es el que realmente abre el cofre.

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
};

const TOTAL_STEPS = Object.keys(achievements).length + 1; // 12 logros + escuchar la historia = 13

let campfireAccessible = localStorage.getItem("amphibia-campfire-access") === "true";
let storyHeard = localStorage.getItem("amphibia-story-heard") === "true";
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

    const unlockedAchievements =
        Object.values(achievements)
        .filter(a=>a).length;

    const unlocked = unlockedAchievements + (storyHeard ? 1 : 0);

    achievementCounter.textContent =
        unlocked + "/" + TOTAL_STEPS;

    progressFill.style.width =
        (unlocked/TOTAL_STEPS*100)+"%";

}

function unlockAchievement(id,title){

    if(!(id in achievements)) return; // ignora ids que ya no existen (como "campfire")

    if(achievements[id]) return;

    achievements[id]=true;

    localStorage.setItem("amphibia-achievements", JSON.stringify(achievements));

    updateProgress();

    showAchievement(title);

    checkCampfireAccess();

}
function showAchievement(title){

    achievementTitle.textContent=title;

    achievementPopup.classList.add("show");

    setTimeout(()=>{

        achievementPopup.classList.remove("show");

    },3500);

}


//========================
// REVISAR ACCESO A LA FOGATA (12 logros)
//========================

function checkCampfireAccess(){

    const completed = Object.values(achievements).every(a => a);

    if(completed && !campfireAccessible){

        campfireAccessible = true;
        localStorage.setItem("amphibia-campfire-access", "true");

        showAchievement("La fogata final puede encenderse...");
    }

}


//========================
// DESBLOQUEAR EL COFRE (paso 13 = escuchar la historia)
//========================

function unlockFinalChest(){

    if(chestUnlocked) return;

    storyHeard = true;
    localStorage.setItem("amphibia-story-heard", "true");

    chestUnlocked = true;
    localStorage.setItem("amphibia-chest", "true");

    updateProgress();

    showAchievement("El Cofre Antiguo se ha desbloqueado");
    chestIcon.classList.add("glow");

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