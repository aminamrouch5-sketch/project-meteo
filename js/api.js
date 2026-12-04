async function GetData(url) {
    try {
        const data = await fetch(url)
        if (!data.ok) {
            throw new Error(`Error HTTP STATUS : ${data.status} `)
        }
        return await data.json().then(jsonData => jsonData.plants)
    }
    catch (e) {
        console.log(`Error : ${e.Error}`)
    }
}




async function getgeoCode(city) {
    const weatherURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`
    try {
        const response = await fetch(weatherURL)
        if (!response.ok) {
            throw new Error(`Error HTTP ${response.status}`)
        }
        const data = await response.json()
        const result = data.results
        const res = { "latitude": result[0].latitude, "longitude": result[0].longitude }
        return res

    } catch {
        console.log("Unspected Error ,try again ...")
    }
}
async function GetWeather(res) {
    const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${res.latitude}&longitude=${res.longitude}&current=temperature_2m,wind_speed_10m,precipitation,precipitation_probability`
    try {
        const response = await fetch(weatherURL)
        if (!response.ok) {
            throw new Error(`Error HTTP : ${response.status}`)
        }

        const data = await response.json()
        console.log(data.current)
        return data.current
    } catch {
        console.log("Inspected Error ...")
    }

}


async function getPlantInfo(scientificName) {
    const url = `https://fr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(scientificName)}`
    try {
        const res = await fetch(url)
        if (!res.ok) throw new Error("Aucune information trouvée")
        const data = await res.json()
        return { title: data.title, text: data.extract, image: data.thumbnail.source }
    } catch {
        return "INSPECTED ERROR"
    }
}
export { GetData, getgeoCode, GetWeather, getPlantInfo }

