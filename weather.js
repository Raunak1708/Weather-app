const apiKey = "8ed4538b03d4427115d323c7e9f33482"; // Replace with your actual API key
const baseUrl = "https://api.openweathermap.org/data/2.5/weather";

const search=document.querySelector(".location")
const result=document.querySelector("#weatherResult")
const go=document.querySelector(".b")

go.addEventListener("click",async (e)=>{
    e.preventDefault();
    const city=search.value.trim();
    if(city===""){
        return;
    }
    try{
        const response=await fetch(`${baseUrl}?q=${city}&appid=${apiKey}&units=metric`)
        if(!response.ok){
            throw new Error("city not found");
        }
        const data=await response.json();
        displayWeather(data);
    }
    catch(error){
        result.innerHTML=`<p>${error.message}</p>`;
    }
})

function displayWeather(data) {
    const { name, main, weather } = data;
    result.innerHTML = `
        <h2>Weather in ${name}</h2>
        <p><strong>${weather[0].main}</strong> - ${weather[0].description}</p>
        <p>🌡️ Temperature: ${main.temp}°C</p>
        <p>💧 Humidity: ${main.humidity}%</p>
        <p>🔽 Min: ${main.temp_min}°C | 🔼 Max: ${main.temp_max}°C</p>
        <p> Feels like: ${main.feels_like}°C</p>
    `;
}
