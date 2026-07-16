let destinations = [];


// ===============================
// LOAD DESTINATION DATA
// ===============================

fetch("data/destinations.json")

.then(response => response.json())

.then(data => {

    destinations = data;

    displayDestinations(destinations);

})

.catch(error => {

    console.log("JSON Error:", error);

});




// ===============================
// DISPLAY DESTINATION CARD
// ===============================

function displayDestinations(data){


    let container = 
    document.getElementById(
        "destination-container"
    );


    if(!container){
        return;
    }


    container.innerHTML = "";



    data.forEach(place => {


        container.innerHTML += `

        <div class="card" onclick="openDetails(${place.id})">


            <img 
            src="${place.image}"
            alt="${place.name}"
            >


            <h3>
            ${place.name}
            </h3>


            <p>
            📍 ${place.location}
            </p>


            <p>
            🏷 ${place.category}
            </p>


            <p>
            ${place.description.substring(0,150)}...
            </p>


        </div>


        `;


    });


}





// ===============================
// SMART SEARCH FUNCTION
// ===============================


const searchInput =
document.getElementById(
    "searchInput"
);



if(searchInput){


searchInput.addEventListener(
"input",
function(){


let keyword =
this.value.toLowerCase().trim();



let result = destinations.filter(place => {



return (


place.name
.toLowerCase()
.includes(keyword)



||

place.category
.toLowerCase()
.includes(keyword)



||

place.location
.toLowerCase()
.includes(keyword)



||

place.description
.toLowerCase()
.includes(keyword)



||

place.facts
.toLowerCase()
.includes(keyword)



||

place.activities
.toLowerCase()
.includes(keyword)



||

place.tips
.toLowerCase()
.includes(keyword)



);


});



displayDestinations(result);



});


}






// ===============================
// OPEN DETAILS PAGE
// ===============================


function openDetails(id){


window.location.href =
"details.html?id=" + id;


}