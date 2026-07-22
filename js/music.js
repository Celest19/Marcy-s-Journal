const musicContainer = document.getElementById("musicContainer");
const closeMusic = document.getElementById("closeMusic");
const audioPlayer = document.getElementById("audioPlayer");
const miniPlayer = document.getElementById("miniPlayer");
const miniPlayerName = document.getElementById("miniPlayerName");
const miniPlayerBtn = document.getElementById("miniPlayerBtn");
const miniPlayerClose = document.getElementById("miniPlayerClose");
const INTRO_THEME_SRC = "./assets/audio/1 Hour - Theme Song 🎶 - Amphibia - Sound Royalty Freedom (128k).mp3";
const INTRO_THEME_NAME = "Tema de Amphibia";

function playIntroTheme() {
    if (audioPlayer.dataset.currentSrc === INTRO_THEME_SRC && !audioPlayer.paused) return;

    audioPlayer.src = INTRO_THEME_SRC;
    audioPlayer.dataset.currentSrc = INTRO_THEME_SRC;
    audioPlayer.loop = true;
    audioPlayer.volume = 0.35;
    audioPlayer.play().catch(() => {
        // el navegador bloqueó el autoplay; sonará en cuanto haya una interacción
    });

    updateMiniPlayer(INTRO_THEME_NAME, true);
    setMiniPlayerIcon(true);
}

function openMusic() {
    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    musicContainer.classList.add("show");
    unlockAchievement(
        "music",
        "🎵 Ecos de Amphibia"
    );
}

function updateMiniPlayer(name, isPlaying) {
    miniPlayerName.textContent = name;
    miniPlayerBtn.classList.toggle("is-playing", isPlaying);
    miniPlayer.classList.add("show");
}

document.querySelectorAll(".songItem").forEach(item => {
    const btn = item.querySelector(".playBtn");
    const name = item.querySelector(".songName").textContent;

    btn.addEventListener("click", () => {
        const isThisSong = audioPlayer.dataset.currentSrc === item.dataset.src;
        const isPlaying = item.classList.contains("playing");

        if (isThisSong && isPlaying) {
            // pausar la que ya está sonando
            audioPlayer.pause();
            item.classList.remove("playing");
            btn.classList.remove("is-playing");
            updateMiniPlayer(name, false);
            return;
        }

        if (isThisSong && !isPlaying) {
            // reanudar la misma cancion donde se quedó
            audioPlayer.play();
            item.classList.add("playing");
            btn.classList.add("is-playing");
            updateMiniPlayer(name, true);
            return;
        }

        // cambiar a una cancion distinta
        document.querySelectorAll(".songItem").forEach(s => {
            s.classList.remove("playing");
            s.querySelector(".playBtn").classList.remove("is-playing");
        });

        audioPlayer.src = item.dataset.src;
        audioPlayer.dataset.currentSrc = item.dataset.src;
        audioPlayer.play();
        item.classList.add("playing");
        btn.classList.add("is-playing");
        updateMiniPlayer(name, true);
    });
});

audioPlayer.addEventListener("ended", () => {
    document.querySelectorAll(".songItem").forEach(s => {
        s.classList.remove("playing");
        s.querySelector(".playBtn").classList.remove("is-playing");
    });
    miniPlayer.classList.remove("show");
});

miniPlayerBtn.addEventListener("click", () => {
    if (audioPlayer.paused) {
        audioPlayer.play();
        miniPlayerBtn.classList.add("is-playing");

        const playingItem = Array.from(document.querySelectorAll(".songItem"))
            .find(item => item.dataset.src === audioPlayer.dataset.currentSrc);
        if (playingItem) {
            playingItem.classList.add("playing");
            playingItem.querySelector(".playBtn").classList.add("is-playing");
        }
    } else {
        audioPlayer.pause();
        miniPlayerBtn.classList.remove("is-playing");

        document.querySelectorAll(".songItem").forEach(s => {
            s.classList.remove("playing");
            s.querySelector(".playBtn").classList.remove("is-playing");
        });
    }
});

miniPlayerClose.addEventListener("click", (e) => {
    e.stopPropagation();
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
    miniPlayer.classList.remove("show");

    document.querySelectorAll(".songItem").forEach(s => {
        s.classList.remove("playing");
        s.querySelector(".playBtn").classList.remove("is-playing");
    });
});

closeMusic.addEventListener("click", (e) => {
    e.stopPropagation();
    // la musica sigue sonando, no la pausamos aqui
    musicContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");
});
const nextTrackBtn = document.getElementById("nextTrackBtn");

function playSongItem(item) {
    const btn = item.querySelector(".playBtn");
    const name = item.querySelector(".songName").textContent;

    document.querySelectorAll(".songItem").forEach(s => {
        s.classList.remove("playing");
        s.querySelector(".playBtn").classList.remove("is-playing");
    });

    audioPlayer.loop = false;
    audioPlayer.src = item.dataset.src;
    audioPlayer.dataset.currentSrc = item.dataset.src;
    audioPlayer.play();
    item.classList.add("playing");
    btn.classList.add("is-playing");
    updateMiniPlayer(name, true);
}

nextTrackBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    const songs = Array.from(document.querySelectorAll(".songItem"));
    const currentIndex = songs.findIndex(item => item.dataset.src === audioPlayer.dataset.currentSrc);

    const nextIndex = (currentIndex + 1) % songs.length;
    playSongItem(songs[nextIndex]);
});