function calculateEco(){

const distance =
parseFloat(
document.getElementById("distance").value
);

const transport =
parseFloat(
document.getElementById("transport").value
);

if(isNaN(distance) || distance<=0){

alert("Please enter a valid distance.");

return;

}

const carbon =
(distance*transport).toFixed(2);

let advice="";

if(transport==0){

advice="🌿 Excellent! Zero carbon emission.";

}

else if(transport<=0.08){

advice="🌱 Great choice! Low carbon transport.";

}

else{

advice="⚠️ Consider using public transport to reduce emissions.";

}

document.getElementById("result").innerHTML=`

<h2>${carbon} kg CO₂</h2>

<p>${advice}</p>

`;

}