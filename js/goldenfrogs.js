const frogCounterBadge = document.getElementById("frogCounterBadge");
const totalGoldenFrogs = 10;

const savedFoundFrogs = JSON.parse(localStorage.getItem("amphibia-goldenfrogs")) || [];
let foundFrogs = [...savedFoundFrogs];

function updateFrogBadge() {
    frogCounterBadge.textContent = `🐸 ${foundFrogs.length}/${totalGoldenFrogs}`;
}

function showFrogToast(text) {
    const toast = document.createElement("div");
    toast.textContent = text;
    toast.style.cssText = `
        position:fixed;
        top:70px;
        right:20px;
        padding:10px 18px;
        background:rgba(58,36,20,.92);
        border:2px solid #f2c94c;
        border-radius:14px;
        color:#f4ebd4;
        font-family:"Patrick Hand",cursive;
        font-size:15px;
        z-index:150;
        box-shadow:0 6px 14px rgba(0,0,0,.4);
        transition:opacity .5s, transform .5s;
        opacity:0;
        transform:translateY(-10px);
    `;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
    });

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(-10px)";
        setTimeout(() => toast.remove(), 500);
    }, 2200);
}

document.querySelectorAll(".goldenFrog").forEach(frog => {
    const id = frog.id;

    if (foundFrogs.includes(id)) {
        frog.classList.add("found");
    }

    frog.addEventListener("click", (e) => {
        e.stopPropagation();

        if (foundFrogs.includes(id)) return;

        frog.classList.add("found");
        foundFrogs.push(id);

        localStorage.setItem("amphibia-goldenfrogs", JSON.stringify(foundFrogs));

        updateFrogBadge();
        showFrogToast(`🐸 Rana ${foundFrogs.length}/${totalGoldenFrogs}`);

        if (foundFrogs.length === totalGoldenFrogs) {
            if (typeof unlockAchievement === "function") {
                unlockAchievement("goldenfrogs", "Encontraste las 10 ranas doradas");
            }

            setTimeout(() => {
                mapContainer.classList.remove("show");
                chestIcon.classList.remove("show");
                openScroll("Has explorado Amphibia al 100%.\n\nMarcy estaría orgullosa de ti.");
            }, 1000);
        }
    });
});

updateFrogBadge();