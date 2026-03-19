const apiKey = "9c90a017e389f7f1c6ba4a6dcac87ea0";
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");


async function checkWeather(city) {
    const response = await fetch(apiURL + city + `&appid=${apiKey}`);   

    if (response.status == 404) {
        document.querySelector(".weather").style.display = "none";
            document.querySelector(".error").style.display = "block";   
    } else {
        let data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C" ;
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    if(data.weather[0].main == "Clouds") {
        weatherIcon.src = "images/cloudy.png";

    } else if (data.weather[0].main == "Snow") {
        weatherIcon.src = "images/snow.png";

    } else if (data.weather[0].main == "Mist") {
        weatherIcon.src = "images/mist.png";

    } else if (data.weather[0].main == "Rain") {
        weatherIcon.src = "images/rainy-day.png";

    } else if (data.weather[0].main == "Clear") {
        weatherIcon.src = "images/sun.png";

    } else if (data.weather[0].main == "Drizzle") {
        weatherIcon.src = "images/drizzle.png";

    } else if (data.weather[0].main == "Wind") {
        weatherIcon.src = "images/wind.png";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";   
   }

    
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
})
