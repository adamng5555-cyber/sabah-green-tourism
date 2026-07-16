const apiKey = "0a86fe142728fb3b5eb22bfce7370ec6";


const city = "Kota Kinabalu";



fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
)


.then(response=>response.json())


.then(data=>{


document.getElementById(
"temperature"
).innerHTML =

"🌡 Temperature: " 
+ data.main.temp 
+ "°C";



document.getElementById(
"weather-condition"
).innerHTML =

"☁️ "
+ data.weather[0].description;



})

.catch(error=>{

console.log(error);

});