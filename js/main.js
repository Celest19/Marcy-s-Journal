const cover = document.getElementById("cover");
const text = document.getElementById("typing");
const button = document.getElementById("continue");
const journal = document.getElementById("journal");
const closeBook = document.getElementById("closeBook");
const chestIcon = document.getElementById("chestIcon");


const message = "If you are reading this...\n\nit means you found my journal.\n\nThere are many memories hidden inside these pages.\n\nCome with me...\n\nLet's explore Amphibia together.";

let i = 0;
let isOpen = false;
let typingTimeout = null;

cover.addEventListener("click", () => {
    if (isOpen) return;
    openBook();
});

closeBook.addEventListener("click", (e) => {
    e.stopPropagation();
    closeBookFn();
});

function openBook() {
    isOpen = true;
    cover.classList.add("open");
    typingTimeout = setTimeout(startTyping, 1000);

    playIntroTheme()
}

function closeBookFn() {
    isOpen = false;
    clearTimeout(typingTimeout);
    cover.classList.remove("open");

    setTimeout(() => {
        text.innerHTML = "";
        text.style.fontSize = "24px";
        i = 0;
        button.style.visibility = "hidden";
        button.style.opacity = "0";
    }, 1200);
}

// Calcula, ANTES de escribir, el tamaño de letra que hace que
// el mensaje completo quepa en el contenedor. Se mide una sola vez
// insertando el texto completo temporalmente, sin que el usuario lo vea escrito.
function calcFitFontSize(el, fullMessage, minSize = 13, maxSize = 24) {
    const htmlVersion = fullMessage.replace(/\n/g, "<br>");
    let fontSize = maxSize;

    el.style.fontSize = fontSize + "px";
    el.innerHTML = htmlVersion;

    while (el.scrollHeight > el.clientHeight && fontSize > minSize) {
        fontSize -= 1;
        el.style.fontSize = fontSize + "px";
    }

    el.innerHTML = ""; // limpiar, la escritura empieza desde cero
    return fontSize;
}

function startTyping() {
    const fitSize = calcFitFontSize(text, message);
    text.style.fontSize = fitSize + "px";
    typeWriter();
}

function typeWriter() {
    if (i < message.length) {
        text.innerHTML += message.charAt(i) === "\n" ? "<br>" : message.charAt(i);
        i++;
        typingTimeout = setTimeout(typeWriter, 35);
    } else {
        button.style.visibility = "visible";
        button.style.opacity = "1";
    }
}

button.addEventListener("click", (e) => {
    e.stopPropagation();
    startMap();
    
});
journal.addEventListener("click", (e) => {
    if (journal.classList.contains("minimized")) {
        e.stopPropagation();
        restoreJournal();
    }
});

const mapContainer = document.getElementById("mapContainer")

function startMap(e) {
    if (e) e.stopPropagation();
    
    // 1. Iniciamos la animación
    journal.style.opacity = "0";
    journal.style.transform = "scale(.8)";

    setTimeout(() => {
        // 2. Aplicamos la clase que lo mueve a la esquina
        journal.classList.add("minimized");
        
        // 3. Forzamos visibilidad absoluta por CSS
        journal.style.opacity = "1";
        journal.style.transform = "translateY(-50%)";
        
        // 4. Mostramos el mapa
        const map = document.getElementById("mapContainer");
        map.classList.add("show");
        chestIcon.classList.add("show"); // 👈 nuevo
        
        // ¡IMPORTANTE!: Aseguramos que el botón no quede oculto por el mapa
        button.style.visibility = "visible";
        button.style.opacity = "1";
        button.style.pointerEvents = "auto";
    }, 500); // Reduje el tiempo a 500ms para que sea más responsivo
    frogCounterBadge.classList.add("show");
}
// Asegúrate de que esta función deje el libro como al principio
function restoreJournal() {
    // 1. Ocultar el mapa
    document.getElementById("mapContainer").classList.remove("show");
    
    // 2. Quitar el modo minimizado para volver al estado normal
    journal.classList.remove("minimized");
    chestIcon.classList.remove("show"); // 👈 nuevo
    
    // 3. LLAMA A TU FUNCIÓN DE CIERRE ORIGINAL
    // Esto es lo que hará que el libro se vea "cerrado" otra vez
    closeBookFn(); 
    
    // 4. Aseguramos posición original
    journal.style.opacity = "1";
    journal.style.transform = "scale(1) rotate(0deg)";
    frogCounterBadge.classList.remove("show");
}
