import { GetData, GetWeather, getgeoCode } from "./api.js"
import { Critique, ref, getAdvice } from "./utility.js"
const url = './data/plants.json'
const plants =  JSON.parse(localStorage.getItem("plants")) || await GetData(url)
const reference = document.getElementById('refrences')
const stockLimite = document.getElementById('stock-limites')
const stockCritique = document.getElementById('stock-critique')
const stockSum = document.getElementById('stock-sum')
const weatherBtn = document.getElementById('weatherBtn')
const weatherInput = document.getElementById('weatherInput')
const weatherError = document.getElementById('weather-error')
const tempSpan = document.getElementById('temp')
const precSpan = document.getElementById('Prec')
const ventSpan = document.getElementById('vent')
const consielSpan = document.getElementById('consiel')

const limites = plants.reduce((sum, currentValue) => sum + Number(currentValue.quantity), 0)
const sum = plants.reduce((sum, currentValue) => sum + Number(currentValue.price), 0)
const critique = Critique(plants)
const reff = ref(plants)


reference.textContent = reff
stockLimite.textContent = limites
stockCritique.textContent = critique
stockSum.textContent = `${sum} DH`




weatherBtn.addEventListener("click", async (e) => {
    let isClean = true
    e.preventDefault()
    const ville = weatherInput.value.trim()
    if (!/^[a-zA-Z]{3,}$/.test(ville)) {
        weatherError.classList.remove('hidden')
        isClean = false
    }
    if (!isClean) {
        return
    }
    if (!weatherError.classList.contains('hidden')) {
        weatherError.classList.add('hidden')
    }
    try {
        const res = await getgeoCode(ville)
        const villestatus = await GetWeather(res)
        console.log(villestatus)
        tempSpan.textContent = `${villestatus.temperature_2m} °C`
        ventSpan.textContent = `${villestatus.wind_speed_10m} km/h`
        precSpan.textContent = `${villestatus.precipitation} mm`
        consielSpan.textContent = `${getAdvice(villestatus.temperature_2m)}`
    }
    catch {
        weatherError.classList.remove('hidden')
    }
})
