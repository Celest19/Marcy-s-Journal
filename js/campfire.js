const campfireContainer = document.getElementById("campfireContainer");
const closeCampfire = document.getElementById("closeCampfire");
const hearStoryBtn = document.getElementById("hearStoryBtn");
const campfireStory = document.getElementById("campfireStory");
const campfireAudio = document.getElementById("campfireAudio");

const finalStory = `Gracias por recorrer Amphibia.

Cada lugar de este mapa guarda un pequeño recuerdo.

Algunos hacen reír.
Otros hacen pensar.

Pero todos fueron puestos aquí con mucho cariño.

Espero que este viaje te saque una sonrisa, igual que Amphibia lo hizo conmigo.

— Anne`;

const lockedMessage = `La fogata aún no puede encenderse...

Parece que faltan recuerdos por descubrir en el mapa.

Vuelve cuando hayas explorado un poco más.`;

let storyIndex = 0;
let storyTyping = null;
let musicWasPlayingBeforeCampfire = false;

function openCampfire() {

    // Solo pide los otros 12 logros, no el cofre final (que incluye a "campfire")
    if (typeof otherAchievementsComplete === "function" && !otherAchievementsComplete()) {
        mapContainer.classList.remove("show");
        chestIcon.classList.remove("show");
        openScroll(lockedMessage);
        return;
    }

    // Pausa la musica del mini reproductor, si estaba sonando
    if (typeof audioPlayer !== "undefined" && !audioPlayer.paused) {
        musicWasPlayingBeforeCampfire = true;
        audioPlayer.pause();

        if (typeof miniPlayerBtn !== "undefined") {
            miniPlayerBtn.classList.remove("is-playing");
        }
        if (typeof setMiniPlayerIcon === "function") {
            setMiniPlayerIcon(false);
        }

        document.querySelectorAll(".songItem").forEach(s => {
            s.classList.remove("playing");
            const btn = s.querySelector(".playBtn");
            if (btn) btn.classList.remove("is-playing");
        });
    } else {
        musicWasPlayingBeforeCampfire = false;
    }

    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    campfireContainer.classList.add("show");

    campfireStory.textContent = "";
    hearStoryBtn.disabled = false;
    hearStoryBtn.style.display = "inline-block";

    campfireAudio.volume = 0.25;
    campfireAudio.play().catch(() => {});
}

hearStoryBtn.addEventListener("click", () => {
    hearStoryBtn.disabled = true;
    storyIndex = 0;
    campfireStory.textContent = "";
    typeStory();
});

function typeStory() {
    if (storyIndex < finalStory.length) {
        campfireStory.textContent += finalStory.charAt(storyIndex);
        storyIndex++;
        storyTyping = setTimeout(typeStory, 35);
    } else {
        hearStoryBtn.style.display = "none";

        // Logro #13: escuchar la historia completa. Con los otros 12 ya
        // hechos, esto completa el objeto entero y checkChest() abre el cofre.
        if (typeof unlockAchievement === "function") {
            unlockAchievement("campfire", "Escuchaste la última historia");
        }
    }
}

closeCampfire.addEventListener("click", (e) => {
    e.stopPropagation();
    clearTimeout(storyTyping);
    campfireAudio.pause();
    campfireContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");

    // Reanuda la musica si estaba sonando antes de entrar
    if (musicWasPlayingBeforeCampfire && typeof audioPlayer !== "undefined") {
        audioPlayer.play();

        if (typeof miniPlayerBtn !== "undefined") {
            miniPlayerBtn.classList.add("is-playing");
        }
        if (typeof setMiniPlayerIcon === "function") {
            setMiniPlayerIcon(true);
        }

        const playingItem = Array.from(document.querySelectorAll(".songItem"))
            .find(item => item.dataset.src === audioPlayer.dataset.currentSrc);
        if (playingItem) {
            playingItem.classList.add("playing");
            const btn = playingItem.querySelector(".playBtn");
            if (btn) btn.classList.add("is-playing");
        }
    }
});