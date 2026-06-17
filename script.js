const apiKey = "75dd1cf98ff5fe0daec1acf4d8a8bed7";

async function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    const url =`https://api.openweathermap.org/data/2.5/weather?q=Dhaka&appid=${apiKey}&units=metric`;

        

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            alert("City not found");
            return;
        }

        document.getElementById("city").textContent =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("temp").textContent =
            `${Math.round(data.main.temp)}°C`;

        document.getElementById("description").textContent =
            `Condition: ${data.weather[0].description}`;

        document.getElementById("humidity").textContent =
            `Humidity: ${data.main.humidity}%`;

        document.getElementById("wind").textContent =
            `Wind Speed: ${data.wind.speed} m/s`;

    } catch (error) {
        alert("Error fetching weather data");
        console.error(error);
    }
}