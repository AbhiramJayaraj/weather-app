const API_KEY = "05be1638792e0beca6ba5d9863238ba7";

async function getWeather() {
    try {
        const city = document.getElementById("city").value.trim();

        if (city === "") {
            alert("Please enter a city name");
            return;
        }

        const weatherUrl =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(weatherUrl);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("weather").innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <h3>${data.main.temp}°C</h3>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather Icon">
            <p><strong>${data.weather[0].description}</strong></p>
            <p>Feels Like: ${data.main.feels_like}°C</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;

        getForecast(city);

    } catch (error) {
        document.getElementById("weather").innerHTML = "";
        document.getElementById("forecast").innerHTML = "";
        alert(error.message);
    }
}

async function getForecast(city) {
    try {
        const forecastUrl =
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(forecastUrl);

        if (!response.ok) {
            throw new Error("Forecast not available");
        }

        const data = await response.json();

        let forecastHTML = "";

        const dailyForecast = data.list.filter(item =>
            item.dt_txt.includes("12:00:00")
        );

        dailyForecast.forEach(day => {
            forecastHTML += `
                <div class="card">
                    <h4>${new Date(day.dt_txt).toLocaleDateString()}</h4>

                    <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" alt="Weather Icon">

                    <p>${day.main.temp}°C</p>
                    <p>${day.weather[0].main}</p>
                </div>
            `;
        });

        document.getElementById("forecast").innerHTML = forecastHTML;

    } catch (error) {
        console.error(error);
    }
}