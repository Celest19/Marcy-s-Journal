const frogFactsContainer = document.getElementById("frogFactsContainer");
const closeFrogFacts = document.getElementById("closeFrogFacts");
const newFactBtn = document.getElementById("newFactBtn");
const frogFactText = document.getElementById("frogFactText");
const frogIconWrap = document.getElementById("frogIconWrap");
const frogFactCounter = document.getElementById("frogFactCounter");

const frogFacts = [
    "Las ranas absorben agua a través de la piel, no beben con la boca.",
    "Algunas ranas pueden saltar más de 20 veces la longitud de su cuerpo.",
    "Las ranas no tienen costillas, por eso pueden aplanarse tanto.",
    "Hay ranas que pueden congelarse casi por completo en invierno y sobrevivir.",
    "El croar de las ranas machos sirve principalmente para atraer pareja.",
    "Algunas especies de ranas cambian de color según la temperatura o el ánimo.",
    "Las ranas tragan usando los ojos: los hunden para empujar la comida hacia la garganta.",
    "Existen más de 7,000 especies conocidas de ranas en el mundo.",
    "La rana más pequeña del mundo mide menos de 8 milímetros.",
    "Algunas ranas pueden vivir más de 20 años en cautiverio.",
    "Las ranas arbóreas tienen almohadillas pegajosas en los dedos para trepar.",
    "El renacuajo respira por branquias antes de convertirse en rana adulta.",
    "Algunas ranas venenosas obtienen su toxina de los insectos que comen.",
    "Las ranas toro pueden saltar distancias de más de 2 metros.",
    "Hay ranas que ponen sus huevos en burbujas de espuma para protegerlos.",
    "Las ranas de cristal tienen la piel del abdomen casi transparente.",
    "Algunas especies de ranas pueden planear entre árboles usando membranas en las patas.",
    "El sonido de una rana puede escucharse a más de un kilómetro de distancia.",
    "Las ranas no necesitan masticar: tragan a sus presas enteras.",
    "Existen ranas que cambian de sexo naturalmente durante su vida.",
    "La piel de la rana ayuda a regular su temperatura corporal.",
    "Algunas ranas hibernan enterradas en el barro durante el invierno.",
    "Las ranas tienen un párpado transparente llamado membrana nictitante.",
    "Ciertas especies de ranas pueden saltar y nadar con la misma facilidad.",
    "El grupo de científicos que estudia anfibios se llama herpetólogos.",
    "Las ranas fueron de los primeros vertebrados en colonizar la tierra firme.",
    "Algunas ranas producen su propio antiséptico natural en la piel.",
    "Las ranas dardo venenosas suelen tener colores muy llamativos como advertencia.",
    "Una rana puede parpadear para ayudar a tragar su comida.",
    "Las ranas macho de algunas especies cargan los huevos en su propia espalda."
];

let usedFacts = [];

function openFrogFacts() {
    mapContainer.classList.remove("show");
    chestIcon.classList.remove("show");
    frogFactsContainer.classList.add("show");

    frogFactText.textContent = "Haz clic en \"Nuevo dato\" para descubrir una curiosidad.";
    frogFactCounter.textContent = "";
    usedFacts = [];
}

newFactBtn.addEventListener("click", () => {
    if (usedFacts.length >= frogFacts.length) {
        usedFacts = [];
    }

    let index;
    do {
        index = Math.floor(Math.random() * frogFacts.length);
    } while (usedFacts.includes(index));

    usedFacts.push(index);

    frogFactText.textContent = frogFacts[index];
    frogFactCounter.textContent = `Dato ${usedFacts.length} / ${frogFacts.length} descubiertos`;

    frogIconWrap.classList.remove("bounce");
    void frogIconWrap.offsetWidth;
    frogIconWrap.classList.add("bounce");
});

closeFrogFacts.addEventListener("click", (e) => {
    e.stopPropagation();
    frogFactsContainer.classList.remove("show");
    mapContainer.classList.add("show");
    chestIcon.classList.add("show");
});