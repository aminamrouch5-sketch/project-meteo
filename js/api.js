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
export {GetData}