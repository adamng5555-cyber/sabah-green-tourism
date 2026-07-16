const params = new URLSearchParams(window.location.search);
const id = params.get("id");

fetch("data/destinations.json")
.then(response => response.json())
.then(data => {

    const place = data.find(item => item.id == id);

    if (!place) {
        document.getElementById("destination-details").innerHTML =
        "<h1>Destination not found.</h1>";
        return;
    }

    document.getElementById("destination-details").innerHTML = `

        <img class="detail-image" src="${place.image}" alt="${place.name}">

        <h1>${place.name}</h1>

        <h3>📍 ${place.location}</h3>

        <h3>Category: ${place.category}</h3>

        <p>${place.description}</p>

        <h3>🌱 Sustainability Score</h3>

        <div class="eco-score">

            <h2>${place.ecoScore}/100</h2>

            <p>${getEcoBadge(place.ecoScore)}</p>

        </div>

        <h3>Interesting Facts</h3>

        <p>${place.facts}</p>

        <h3>Activities</h3>

        <p>${place.activities}</p>

        <h3>Travel Tips</h3>

        <p>${place.tips}</p>

        <button id="favBtn">❤️ Add to Favourite</button>

    `;

    // =========================
    // LEAFLET MAP
    // =========================

    const map = L.map("map").setView(
        [place.latitude, place.longitude],
        11
    );

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "&copy; OpenStreetMap contributors"
        }
    ).addTo(map);

    L.marker([place.latitude, place.longitude])
        .addTo(map)
        .bindPopup(place.name)
        .openPopup();

    // =========================
    // FAVOURITE
    // =========================

    const favBtn = document.getElementById("favBtn");

    let favourites =
        JSON.parse(localStorage.getItem("favourites")) || [];

    if (favourites.includes(place.id)) {
        favBtn.innerHTML = "❤️ Saved";
    }

    favBtn.addEventListener("click", () => {

        if (!favourites.includes(place.id)) {

            favourites.push(place.id);

            localStorage.setItem(
                "favourites",
                JSON.stringify(favourites)
            );

            favBtn.innerHTML = "❤️ Saved";

            alert("Destination added to favourites!");

        } else {

            favourites = favourites.filter(
                item => item !== place.id
            );

            localStorage.setItem(
                "favourites",
                JSON.stringify(favourites)
            );

            favBtn.innerHTML = "❤️ Add to Favourite";

            alert("Destination removed from favourites!");

        }

    });

});

function getEcoBadge(score){

    if(score >= 90){
        return "🏆 Eco Champion - Excellent Sustainable Destination";
    }

    else if(score >= 75){
        return "🌿 Green Destination - Good Sustainability";
    }

    else{
        return "🌱 Developing Sustainable Practices";
    }

}