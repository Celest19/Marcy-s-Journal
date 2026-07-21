const weatherLayer = document.getElementById("weatherLayer");
const weatherToggleBtn = document.getElementById("weatherToggleBtn");

const weatherStates = ["clear", "rain", "leaves", "fireflies", "snow", "ice", "sunset", "night"];
const weatherIcons = {
    clear: "☀️",
    rain: "🌧️",
    leaves: "🍂",
    fireflies: "✨",
    snow: "❄️",
    ice: "🧊",
    sunset: "🌅",
    night: "🌙"
};

let currentWeatherIndex = 0;
let weatherElements = [];

function clearWeather() {
    weatherElements.forEach(el => el.remove());
    weatherElements = [];
    weatherLayer.className = "";
}

function applyWeather(state) {
    clearWeather();
    weatherToggleBtn.textContent = weatherIcons[state];

    if (state === "rain") {
        for (let i = 0; i < 60; i++) {
            const drop = document.createElement("div");
            drop.className = "raindrop";
            drop.style.left = Math.random() * 100 + "%";
            drop.style.animationDuration = (0.5 + Math.random() * 0.5) + "s";
            drop.style.animationDelay = Math.random() * 1 + "s";
            weatherLayer.appendChild(drop);
            weatherElements.push(drop);
        }
    }

    if (state === "leaves") {
        for (let i = 0; i < 18; i++) {
            const leaf = document.createElement("div");
            leaf.className = "leaf";
            leaf.style.left = Math.random() * 100 + "%";
            leaf.style.animationDuration = (6 + Math.random() * 5) + "s";
            leaf.style.animationDelay = Math.random() * 6 + "s";
            leaf.style.background = Math.random() > .5 ? "#b8862f" : "#8b5a2f";
            weatherLayer.appendChild(leaf);
            weatherElements.push(leaf);
        }
    }

    if (state === "fireflies") {
        for (let i = 0; i < 14; i++) {
            const fly = document.createElement("div");
            fly.className = "ambientFirefly";
            fly.style.top = (20 + Math.random() * 60) + "%";
            fly.style.left = (5 + Math.random() * 90) + "%";
            fly.style.animationDuration = (3 + Math.random() * 3) + "s, " + (1.5 + Math.random() * 1.5) + "s";
            fly.style.animationDelay = Math.random() * 3 + "s";
            weatherLayer.appendChild(fly);
            weatherElements.push(fly);
        }
    }

    if (state === "snow") {
        for (let i = 0; i < 40; i++) {
            const flake = document.createElement("div");
            flake.className = "snowflake";
            flake.style.left = Math.random() * 100 + "%";
            flake.style.width = flake.style.height = (4 + Math.random() * 4) + "px";
            flake.style.animationDuration = (8 + Math.random() * 6) + "s";
            flake.style.animationDelay = Math.random() * 8 + "s";
            weatherLayer.appendChild(flake);
            weatherElements.push(flake);
        }
    }

    if (state === "ice") {
        weatherLayer.classList.add("weather-ice");
    }

    if (state === "sunset") {
        weatherLayer.classList.add("weather-sunset");
    }

    if (state === "night") {
        weatherLayer.classList.add("weather-night");
    }
}

function cycleWeather() {
    currentWeatherIndex = (currentWeatherIndex + 1) % weatherStates.length;
    applyWeather(weatherStates[currentWeatherIndex]);
}

weatherToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    cycleWeather();
});

applyWeather(weatherStates[0]);