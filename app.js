const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const condition = document.getElementById("condition");

const weatherCard = document.getElementById("weatherCard");
const errorMessage = document.getElementById("errorMessage");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city) {
        getWeather(city);
    }
});

async function getWeather(city) {
    try {
        errorMessage.textContent = "";
        weatherCard.classList.add("hidden");

        const url = `https://wttr.in/${city}?format=j1`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        cityName.textContent = city.toUpperCase();
        temperature.textContent = data.current_condition[0].temp_C;
        humidity.textContent = data.current_condition[0].humidity;
        wind.textContent = data.current_condition[0].windspeedKmph;
        condition.textContent =
            data.current_condition[0].weatherDesc[0].value;

        weatherCard.classList.remove("hidden");

    } catch (error) {
        errorMessage.textContent =
            "Unable to fetch weather data. Please try again.";
        console.error(error);
    }
}