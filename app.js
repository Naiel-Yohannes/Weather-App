const input = document.querySelector(".enter");
const button = document.querySelector(".get-weather")
const card = document.querySelector(".card")
const apiKey = "f592f4c8e9f99994f162162fb7aeecc3"

button.addEventListener("click", async e => {
    const city = input.value;

    
    if(city){
        try{
            const loading = document.createElement("p")
            loading.textContent = "Loading..."
            card.style.display = "flex"
            card.appendChild(loading)

            const api = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)

            if(!api.ok){
                if(api.status === 404) {
                    throw new Error("City not found. Please check the spelling.")
                } else {
                    throw new Error("Could not fetch data")
                }
                
            }

            const data = await api.json()
            
            card.style.display = "flex"
            card.textContent = ""
            const cityName = document.createElement("h1")
            cityName.classList.add("city-name")
            cityName.textContent = data.name
            card.appendChild(cityName)

            const temp = document.createElement("h1")
            temp.classList.add("temp")
            temp.textContent = Math.round(data.main.temp) + "°C"
            card.appendChild(temp)

            const humidity = document.createElement("p")
            humidity.textContent = "Humidity: " + data.main.humidity + "%"
            humidity.style.fontWeight = "bold";
            card.appendChild(humidity)

            const description = document.createElement("p")
            description.classList.add("sky")
            description.style.fontWeight = "bold"
            description.style.fontStyle = "italic"
            description.textContent = data.weather[0].description
            card.appendChild(description)

            const img = document.createElement("img")
            img.classList.add("emoji")
            img.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
            card.appendChild(img)

            document.querySelector(".enter").value = "";

        } catch(error){
            card.textContent = ""
            let errorMsg = document.createElement("p")
            errorMsg.classList.add("error")
            errorMsg.textContent = error.message
            card.appendChild(errorMsg)
            card.style.display = "flex"
            document.querySelector(".enter").value = "";
        }

    } else {
        card.textContent = ""
        let error = document.createElement("p")
        error.classList.add("error")
        error.textContent = "Please enter a city"
        card.appendChild(error)
        card.style.display = "flex"
    }
})