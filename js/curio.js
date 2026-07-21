const curioContainer = document.getElementById("curioContainer");
const closeCurio = document.getElementById("closeCurio");
const nextCurioBtn = document.getElementById("nextCurioBtn");
const curioText = document.getElementById("curioText");
const curioIconWrap = document.getElementById("curioIconWrap");

const curioFacts = [
    "Matt Braly se inspiró en los viajes que hizo de niño a Tailandia para crear gran parte del mundo de Amphibia.",

    "El apellido de Anne, Boonchuy, es de origen tailandés y refleja las raíces de su familia.",

    "La música de Amphibia utiliza instrumentos inspirados en la cultura del sudeste asiático para darle identidad propia al mundo.",

    "Las tres piedras de la Caja de la Calamidad representan las principales virtudes de Anne, Sasha y Marcy: corazón, fuerza e ingenio.",

    "Matt Braly confirmó que Marcy es el personaje con el que más se identifica personalmente.",

    "Muchas criaturas de Amphibia están inspiradas en anfibios e insectos reales, aunque con diseños exagerados y fantásticos.",

    "Cada región de Amphibia tiene una arquitectura distinta para reflejar la cultura de ranas, sapos y tritones.",

    "El castillo de Newtopia fue diseñado para transmitir conocimiento y antigüedad más que poder militar.",

    "La libreta de Marcy contiene numerosos mapas y anotaciones que nunca llegan a mostrarse completamente en la serie.",

    "El equipo de animación escondió pequeños detalles y referencias en muchos fondos para quienes vuelven a ver los episodios.",

    "El color verde está presente constantemente durante la aventura de Marcy como una forma de representar su conexión con la Gema del Ingenio.",

    "Sprig fue uno de los primeros personajes diseñados para la serie y su personalidad prácticamente no cambió durante el desarrollo.",

    "Hop Pop fue pensado como el equilibrio entre la sabiduría y el humor, convirtiéndose en una figura paterna para Anne.",

    "Los escenarios de Amphibia fueron pintados buscando que parecieran ilustraciones de un cuento de aventuras.",

    "El episodio final tardó mucho más tiempo en producirse que un episodio normal debido a la cantidad de animación y efectos especiales.",

    "La Caja de la Calamidad tiene grabados y símbolos que hacen referencia a civilizaciones antiguas de Amphibia.",

    "Muchos nombres de lugares del mapa son juegos de palabras relacionados con anfibios.",

    "Las expresiones faciales exageradas de los personajes fueron una de las características que Matt Braly más quería mantener durante toda la serie.",

    "Las amistades entre Anne, Sasha y Marcy fueron escritas pensando en que se sintieran imperfectas, como ocurre en la vida real.",

    "La mayoría de los fondos de Amphibia cuentan pequeñas historias por sí solos si los observas con atención."
];

let usedCurios = [];

function openCurio() {
    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    curioContainer.classList.add("show");

    curioText.textContent = "Haz clic en \"Siguiente dato\" para descubrir una curiosidad.";
    usedCurios = [];

    if (typeof unlockAchievement === "function") {
        unlockAchievement("curio", "Abriste la caja de curiosidades");
    }
}

nextCurioBtn.addEventListener("click", () => {
    if (usedCurios.length >= curioFacts.length) {
        usedCurios = [];
    }

    let index;
    do {
        index = Math.floor(Math.random() * curioFacts.length);
    } while (usedCurios.includes(index));

    usedCurios.push(index);

    curioText.textContent = curioFacts[index];

    curioIconWrap.classList.remove("pop");
    void curioIconWrap.offsetWidth;
    curioIconWrap.classList.add("pop");
});

closeCurio.addEventListener("click", (e) => {
    e.stopPropagation();
    curioContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");
});