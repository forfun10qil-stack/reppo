function openPlanet(name) {
    window.location.href = `${ name }.html`;
}

// При возвращении из планеты
const urlParams = new URLSearchParams(window.location.search);
const collectedPlanet = urlParams.get("collected");

if (collectedPlanet) {
    localStorage.setItem(collectedPlanet, "collected");
}

// Подсвечиваем собранные планеты
["earth", "mars"].forEach(planet => {
    if (localStorage.getItem(planet) === "collected") {
        const el = document.querySelector(`.${ planet }`);
        if (el) el.classList.add("collected");
    }
});