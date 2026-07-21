const libraryContainer = document.getElementById("libraryContainer");
const closeLibrary = document.getElementById("closeLibrary");

function openLibrary() {
    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    libraryContainer.classList.add("show");
    unlockAchievement(
        "library",
        "Bibliotecario de Newtopia"
    );
}

document.querySelectorAll(".book").forEach(book => {
    book.style.setProperty("--book-color", book.dataset.color);

    book.addEventListener("click", (e) => {
        e.stopPropagation();
        libraryContainer.classList.remove("show");
        openScroll(book.dataset.message);
    });
});

closeLibrary.addEventListener("click", (e) => {
    e.stopPropagation();
    libraryContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");
});