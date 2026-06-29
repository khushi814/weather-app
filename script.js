const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

document.getElementById("city").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const apiKey = "2e2aba73c9b140dd913162129262906";

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city},India&aqi=yes`;;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").innerHTML =
            `${data.location.name}, ${data.location.country}`;

        document.getElementById("temp").innerHTML =
            `${data.current.temp_c}°C`;

        document.getElementById("condition").innerHTML =
            data.current.condition.text;

        document.getElementById("humidity").innerHTML =
            `${data.current.humidity}%`;

        document.getElementById("wind").innerHTML =
            `${data.current.wind_kph} km/h`;

        document.getElementById("icon").src =
            "https:" + data.current.condition.icon;

    } catch (error) {
        alert(error.message);
    }
}