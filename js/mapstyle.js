const mapImage = document.getElementById("mapImage");
const styleButtons = document.querySelectorAll(".styleBtn");

mapImage.classList.add("style-normal");

styleButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.stopPropagation();

        styleButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        mapImage.classList.remove("style-normal", "style-parchment", "style-sketch", "style-night");
        mapImage.classList.add("style-" + btn.dataset.style);

        localStorage.setItem("amphibia-map-style", btn.dataset.style);
    });
});

const savedStyle = localStorage.getItem("amphibia-map-style");
if (savedStyle) {
    const savedBtn = document.querySelector(`.styleBtn[data-style="${savedStyle}"]`);
    if (savedBtn) savedBtn.click();
}