async function getWeather() {
  let city = document.getElementById("city").value.trim()
  let errorBox = document.getElementById("error")
  let resultBox = document.getElementById("result")

  errorBox.textContent = ""
  resultBox.textContent = ""

  if (!city) {
    errorBox.textContent = "Please enter a city name."
    return
  }

  let API_KEY = "a47f6aceaba047e0a1442616252012"
  let url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`

  try {
    let res = await fetch(url)

    if (!res.ok) {
      throw new Error("City not found")
    }

    let data = await res.json()

    let temp = data.current.temp_c
    let humidity = data.current.humidity
    let condition = data.current.condition.text

    resultBox.innerHTML = `
      <p><strong>City:</strong> ${city}</p>
      <p><strong>Temperature:</strong> ${temp}°C</p>
      <p><strong>Humidity:</strong> ${humidity}%</p>
      <p><strong>Condition:</strong> ${condition}</p>
    `;
  }

  catch (err) {
    errorBox.textContent = "Invalid city name. Please try again."
  }
}