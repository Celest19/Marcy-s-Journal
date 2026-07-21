document.querySelectorAll(".hotspot").forEach(spot => {
    spot.addEventListener("click", (e) => {
        e.stopPropagation();

        if (spot.id === "darkWoodsSpot") {
            startBattle(
                "Venciste a la criatura de los Bosques Oscuros...\n\nAsí como tú siempre me ayudaste a vencer mis propios momentos difíciles.",
                "Una criatura de los Bosques Oscuros bloquea el camino..."
            );
        }
        else if (spot.id === "musicSpot") {
            openMusic();
        }
        else if (spot.id === "newtopiaSpot") {
            openLibrary();
        }
        else if (spot.id === "shipSpot") {
            openShip();
        } 
        else if (spot.id === "deskSpot") {
            openDesk();
        }
        else if (spot.id === "diceSpot") {
            openDice();
        }
        else if (spot.id === "frogFactsSpot") {
            openFrogFacts();
        }
        else if (spot.id === "todoSpot") {
            openTodo();
        }
        else if (spot.id === "gemsSpot") {
            openGems();
        }
        else if (spot.id === "puzzleSpot") {
            openPuzzle();
        }
        else if (spot.id === "bessieSpot") {
            openBessie();
        }
        else if (spot.id === "curioBoxSpot") {
            openCurio();
        }
        else if (spot.id === "fireflySpot") {
            openFirefly();
        }
        else if (spot.id === "campfireSpot") {
            openCampfire();
        }
        else {
            openScroll(spot.dataset.message);
        }

    });
});