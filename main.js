// ================================
// LOAD DESTINATIONS DATA
// ================================


let destinations = [];



fetch("data/destinations.json")

.then(response => response.json())

.then(data => {


    destinations = data;



    // Papar card jika page mempunyai destination container

    displayDestinations(destinations);



    // Check URL search

    let urlSearch = new URLSearchParams(
        window.location.search
    );


    let search = urlSearch.get("search");



    if(search){


        let filtered = destinations.filter(place =>


            place.name
            .toLowerCase()
            .includes(search.toLowerCase())


        );


        displayDestinations(filtered);


    }



});






// ================================
// DISPLAY DESTINATION CARD
// ================================


function displayDestinations(data){



    let container = 
    document.getElementById(
        "destination-container"
    );



    // Kalau page tiada card container
    // jangan buat error

    if(!container){

        return;

    }




    container.innerHTML = "";





    data.forEach(place => {



        container.innerHTML += `

<div class="card">


<img src="${place.image}">



<div class="card-content">



<span class="category-badge">

${place.category}

</span>




<h3>

${place.name}

</h3>




<p>

📍 ${place.location}

</p>





<div class="eco-badge">


🌱 Eco Score:

<strong>
${place.ecoScore}/100
</strong>


</div>





<p>

${place.description.substring(0,120)}...

</p>





<button onclick="openDetails(${place.id})">

Explore Destination

</button>



</div>



</div>



`;



    });



}









// ================================
// SEARCH DESTINATION PAGE
// ================================


let searchInput = 
document.getElementById("searchInput");



if(searchInput){



searchInput.addEventListener(
"input",
function(){



    let keyword =
    this.value.toLowerCase();



    let result =
    destinations.filter(place =>



        place.name
        .toLowerCase()
        .includes(keyword)



    );



    displayDestinations(result);



});



}








// ================================
// OPEN DETAILS PAGE
// ================================


function openDetails(id){


    window.location.href =
    "details.html?id=" + id;


}









// ================================
// HOMEPAGE SEARCH
// ================================


function searchDestination(){



let input =
document.getElementById(
"homeSearch"
);



if(!input){

    return;

}




let keyword =
input.value;



if(keyword.trim() !== ""){


    window.location.href =
    "destinations.html?search="
    + keyword;


}



}









// ================================
// STATISTICS COUNTER
// ================================



const counters =
document.querySelectorAll(".counter");



counters.forEach(counter => {



let target =
Number(
counter.getAttribute("data-target")
);



let count = 0;



let speed = target / 100;



function update(){



if(count < target){



count += speed;



counter.innerText =
Math.ceil(count);



setTimeout(
update,
20
);



}

else{


counter.innerText =
target;


}



}



update();



});