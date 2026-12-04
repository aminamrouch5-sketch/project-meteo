import { GetData, getPlantInfo } from "./api.js";
const url = './data/plants.json'
const plants = JSON.parse(localStorage.getItem("plants")) || await GetData(url)
import { createLi, EditForm } from "./ui.js";
const body = document.querySelector('body')
const form = document.getElementById('ajoute-form')
const ul = document.getElementById('list')
const nameFilter = document.getElementById('name-filter')
const expositionFilter = document.getElementById('exposition-filter')
const otherFilters = document.getElementById('filter')
const deleteDialog = document.getElementById('deleteDialog')
let sortedProducts = plants
var isOpend = false
// show produits
plants.forEach(element => {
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
            id: `plt-${plants.length + 1}`,
            name: name,
            scientificName: scientName,
            category: category,
            exposition: exposition,
            watering: arrosage,
            quantity: Number(quantity),
            price: Number(prix),
            image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80"
        };

        plants.push(produit);
        createLi(produit, ul);
        localStorage.setItem("plants", JSON.stringify(plants))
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
        deleteDialog.showModal()
        deleteDialog.addEventListener('click', (e) => {
            e.preventDefault()
            const butt = e.target.closest('button')
            if (!butt) return
            if (butt.getAttribute('id') == "annulerDel") {
                deleteDialog.close()
            }
            else if (butt.getAttribute('id') == "supprimerDel") {
                plants.splice(plantIndex, 1)
                currentList.remove()
                localStorage.setItem("plants", JSON.stringify(plants))
                deleteDialog.close()
            }
        })

    }
    else if (button.getAttribute('for') == 'modifier') {
        console.log(plants[plantIndex])
        if (isOpend) return
        const formEdit = EditForm(plants[plantIndex])
        body.appendChild(formEdit)
        isOpend = true
        formEdit.addEventListener('click', (e) => {
            e.preventDefault()
            const button = e.target.closest('button')
            if (!button) return
            if (button.getAttribute('id') == "annuleButton") {

                formEdit.remove()
                isOpend = false

            }
            else if (button.getAttribute('id') == "modifierButton") {
                const name = document.getElementById('edit-nom').value.trim()
                const scienName = document.getElementById('edit-nom-sc').value.trim()
                const categor = document.getElementById('edit-category').value
                const expos = document.getElementById('edit-exposition').value
                const arros = document.getElementById('edit-arrosage').value
                const quantit = document.getElementById('edit-quantity').value.trim()
                const pricee = document.getElementById('edit-prix').value.trim()

                let isClean = true

                if (!/^[a-zA-ZÀ-ÿ\s]{3,}$/.test(name)) {
                    document.getElementById('edit-nom-error').textContent = "S'il te plaît, donne un nom valide (min 3 lettres).";
                    document.getElementById('edit-nom-error').classList.remove('hidden');
                    isClean = false;
                } else {
                    document.getElementById('edit-nom-error').classList.add('hidden');
                }


                if (!/^[a-zA-ZÀ-ÿ\s]{3,}$/.test(scienName)) {
                    document.getElementById('edit-nom-sc-error').textContent = "S'il te plaît, donne un nom scientifique valide.";
                    document.getElementById('edit-nom-sc-error').classList.remove('hidden');
                    isClean = false;
                } else {
                    document.getElementById('edit-nom-sc-error').classList.add('hidden');
                }


                if (!/^[0-9]+$/.test(quantit) || Number(quantit) <= 0) {
                    document.getElementById('edit-quantity-error').textContent = "La quantité doit être un nombre entier positif (supérieur à 0).";
                    document.getElementById('edit-quantity-error').classList.remove('hidden');
                    isClean = false;
                } else {
                    document.getElementById('edit-quantity-error').classList.add('hidden');
                }

                if (!/^[0-9]+(\.[0-9]{1,2})?$/.test(pricee) || Number(pricee) <= 0) {
                    document.getElementById('edit-prix-error').textContent = "Le prix doit être un nombre positif valide.";
                    document.getElementById('edit-prix-error').classList.remove('hidden');
                    isClean = false;
                } else {
                    document.getElementById('edit-prix-error').classList.add('hidden');
                }


                if (isClean) {
                    isOpend = false
                    plants[plantIndex].name = name
                    plants[plantIndex].scientificName = scienName
                    plants[plantIndex].category = categor
                    plants[plantIndex].exposition = expos
                    plants[plantIndex].watering = arros
                    plants[plantIndex].quantity = quantit
                    plants[plantIndex].price = pricee
                    ul.innerHTML = ``
                    plants.forEach(element => {
                        createLi(element, ul)
                    });
                    formEdit.remove()
                    localStorage.setItem("plants", JSON.stringify(plants))
                }
            }
        })

    }

})


// charachters filter

nameFilter.addEventListener('input', (e) => {
    let isFound = false
    ul.innerHTML = ``
    plants.forEach(plant => {
        if (plant.name.toLowerCase().startsWith(nameFilter.value.trim().toLowerCase())) {
            createLi(plant, ul)
            isFound = true
        }

    })
    if (!isFound) {

        ul.innerHTML = `<span class="col-span-full w-full text-center text-gray-500 text-lg font-bold py-10">
                        Aucune plante trouvée
                    </span>`
    }
})

//

expositionFilter.addEventListener('input', (e) => {
    ul.innerHTML = ``
    switch (expositionFilter.value) {
        case "Plein soleil":
            plants.forEach(plant => {
                if (plant.exposition == "Plein soleil") {
                    createLi(plant, ul)
                }
            })
            break
        case "Mi-ombre":
            plants.forEach(plant => {
                if (plant.exposition == "Mi-ombre") {
                    createLi(plant, ul)
                }
            })
            break
        case "Ombre":
            plants.forEach(plant => {
                if (plant.exposition == "Ombre") {
                    createLi(plant, ul)
                }
            })
            break
        case "Lumière indirecte":
            plants.forEach(plant => {
                if (plant.exposition == "Lumière indirecte") {
                    createLi(plant, ul)
                }
            })
            break
    }
})

otherFilters.addEventListener('input', (e) => {
    sortedProducts = plants
    ul.innerHTML = ``

    switch (otherFilters.value) {
        case "A-Z":
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            sortedProducts.forEach((plant) => {
                createLi(plant, ul)
            })
            break
        case "Z-A":
            sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
            sortedProducts.forEach((plant) => {
                createLi(plant, ul)
            })
            break
        case "croissant":
            sortedProducts.sort((a, b) => (a.price - b.price))
            sortedProducts.forEach((plant) => {
                createLi(plant, ul)
            })
            break
        case "decroissant":
            sortedProducts.sort((a, b) => (b.price - a.price))
            sortedProducts.forEach((plant) => {
                createLi(plant, ul)
            })
            break
        case "quantity-stock":
            sortedProducts.sort((a, b) => (b.quantity - a.quantity))
            sortedProducts.forEach((plant) => {
                createLi(plant, ul)
            })
            break
    }
})

ul.addEventListener('click', async (e) => {
    const dialoguePlant = document.getElementById('plantDetail')
    let image = e.target.closest("img")
    if (!image) return
    let clickedList = e.target.closest('li')
    const scienName = clickedList.querySelector('p').textContent
    const plantDetails = await getPlantInfo(scienName)
    dialoguePlant.innerHTML = `
    <img src="${plantDetails.image}" alt="Nom de la plante" class="h-48 w-full object-cover bg-[#d9f0c4]">

        <div class="p-6">
            <h2 class="font-extrabold text-xl mb-2">${plantDetails.title}</h2>
            <p class="text-gray-600 text-sm mb-6">
                ${plantDetails.text}
            </p>

            <form method="dialog">
                <button class="w-full bg-[#123a27] text-white py-2 rounded-md font-bold">Fermer</button>
            </form>
        </div>`
        dialoguePlant.showModal()
})
console.log(await getPlantInfo("Menthe Poivrée"))

