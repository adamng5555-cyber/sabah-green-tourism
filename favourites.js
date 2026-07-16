const favourites =
JSON.parse(localStorage.getItem("favourites")) || [];

fetch("data/destinations.json")

.then(response=>response.json())

.then(data=>{

const favouritePlaces =
data.filter(place=>
favourites.includes(place.id)
);

const container =
document.getElementById("favCards");

if(favouritePlaces.length===0){

container.innerHTML=`
<h2>No favourite destinations yet.</h2>
`;

return;

}

favouritePlaces.forEach(place=>{

container.innerHTML += `

<div class="card">

<img src="${place.image}">

<h3>${place.name}</h3>

<p>${place.location}</p>

<a href="details.html?id=${place.id}">
<button>
View Details
</button>
</a>

</div>

`;

});

});