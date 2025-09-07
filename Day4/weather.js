fetch("https://geocoding-api.open-meteo.com/v1/search?name=hanoi")
.then((res) => res.json())
.then((data) => {
    // console.log(data);
    /**
     * {
     *      generationtime_ms:
     *      results: [{}]
     * }
     */
    console.log(data.results[0].latitude);
    console.log(data.results[0].longitude);

    let latitude = data.results[0].latitude
    let longitude = data.results[0].longitude

    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`)
    .then(res => res.json())
    .then((dataWeather) => {
        console.log(dataWeather.current_weather.temperature)
        console.log(dataWeather.current_weather.windspeed)
    })
})


let arrayWeatherSearch = [
    {
        address: "hanoi",
        temperature: 39.8,
        windspeed: 19.6
    },
    {
        address: "hcm",
        temperature: 17,
        windspeed: 2.0
    }
]

localStorage.setItem("list_weather", JSON.stringify(arrayWeatherSearch))