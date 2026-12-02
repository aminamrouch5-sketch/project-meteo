import { GetData } from "./api.js";
const url = './data/plants.json'
const plants = await GetData(url)
import { createLi , EditForm } from "./ui.js";
const products = await GetData(url)
const body = document.querySelector('body')
const form = document.getElementById('ajoute-form')
const ul = document.getElementById('list')



// show produits
products.forEach(element => {
    createLi(element, ul)
});


// add produits
// 1- input validation :

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('nom').value.trim();
    const scientName = document.getElementById('nom-sc').value.trim();
    const category = document.getElementById('category-sel').value.trim();
    const exposition = document.getElementById('exp-sel').value.trim();
    const arrosage = document.getElementById('arr-sel').value.trim();
    const quantity = document.getElementById('quantity-inp').value.trim();
    const prix = document.getElementById('prix-inp').value.trim();

    let isClean = true;


    if (!/^[a-zA-ZÀ-ÿ\s]{3,}$/.test(name)) {
        document.getElementById('nom-error').textContent = "S'il te plaît, donne un nom valide (min 3 lettres).";
        document.getElementById('nom-error').classList.remove('hidden');
        isClean = false;
    } else {
        document.getElementById('nom-error').classList.add('hidden');
    }


    if (!/^[a-zA-ZÀ-ÿ\s]{3,}$/.test(scientName)) {
        document.getElementById('error-sc').textContent = "S'il te plaît, donne un nom scientifique valide.";
        document.getElementById('error-sc').classList.remove('hidden');
        isClean = false;
    } else {
        document.getElementById('error-sc').classList.add('hidden');
    }


    if (!/^[0-9]+$/.test(quantity) || Number(quantity) <= 0) {
        document.getElementById('quan-error').textContent = "La quantité doit être un nombre entier positif (supérieur à 0).";
        document.getElementById('quan-error').classList.remove('hidden');
        isClean = false;
    } else {
        document.getElementById('quan-error').classList.add('hidden');
    }

    if (!/^[0-9]+(\.[0-9]{1,2})?$/.test(prix) || Number(prix) <= 0) {
        document.getElementById('prix-error').textContent = "Le prix doit être un nombre positif valide.";
        document.getElementById('prix-error').classList.remove('hidden');
        isClean = false;
    } else {
        document.getElementById('prix-error').classList.add('hidden');
    }


    if (isClean) {
        const produit = {
            id: `plt-${products.length + 1}`,
            name: name,
            scientificName: scientName,
            category: category,
            exposition: exposition,
            watering: arrosage,
            quantity: Number(quantity),
            price: Number(prix),
            image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80"
        };

        products.push(produit);
        createLi(produit, ul);

        form.reset();
    }
});


// listener fot modifier or suppremier button 
ul.addEventListener('click', (e) => {
    e.preventDefault()
    const currentList = e.target.closest('li')
    const button = e.target.closest('button')

    if (!button) return;
    const plantIndex = plants.findIndex(plant => plant.id == currentList.dataset.id)
    console.log(plantIndex)
    if (button.getAttribute('for') == 'suppremier') {
        plants.splice(plantIndex, 1)
        currentList.remove()
    }
    else if(button.getAttribute('for')== 'modifier'){
        console.log(plants[plantIndex])
        const formEdit = EditForm(plants[plantIndex])
        body.appendChild(formEdit)
        
    }
    formEdit.addEventListener('click',(e)=>{
        e.preventDefault()
        const button = e.target.closest('button')
        console.log(button)
    })
})
