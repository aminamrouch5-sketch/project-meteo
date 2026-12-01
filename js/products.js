import { GetData } from "./api.js";
const url = './data/plants.json'
const plants = await GetData(url)
import { createLi } from "./ui.js";
const products = await GetData(url)
const ul = document.getElementById('list')

products.forEach(element => {
    createLi(element,ul)
});