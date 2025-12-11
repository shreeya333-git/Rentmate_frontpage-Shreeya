function selectCity(cityName) {
    alert("You selected: " + cityName);

    // Save in local storage (optional)
    localStorage.setItem("selectedCity", cityName);

    // Redirect or update UI
    // window.location.href = "homepage.html?city=" + cityName;
}

function filterCities() {
    const input = document.querySelector(".search-bar").value.toLowerCase();
    const items = document.querySelectorAll(".city-item");

    items.forEach(item => {
        const text = item.innerText.toLowerCase();
        item.style.display = text.includes(input) ? "block" : "none";
    });
}
