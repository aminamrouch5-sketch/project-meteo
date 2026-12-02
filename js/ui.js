function createLi(element, ul) {
    let li = document.createElement('li')

    li.className = 'w-[300px] bg-white rounded-xl shadow border border-gray-200 overflow-hidden'
    li.innerHTML = `<li class="w-[300px] bg-white rounded-xl shadow border border-gray-200 overflow-hidden" data-id="${element.id}">
                <img src="${element.image}"
                     class="h-[100px] w-full object-cover bg-[#d9f0c4]">
                <div class="p-4">
                    <span class="font-extrabold text-lg block">${element.name}</span>
                    <p class="text-gray-500 text-sm mb-2">${element.scientificName}</p>


                    <div class="flex justify-between items-center text-sm mb-2">
                        <span>Quantite : ${element.quantity}</span>
                        <span id="${element.id}" class="bg-red-100 text-red-600 px-2 py-0.5 rounded text-xs font-bold">
                            stock critique
                        </span>
                    </div>
                    <span class="font-bold text-green-700 block mb-3">${element.price} DH</span>
                    <div class="flex gap-2">
                        <button class="flex-1 bg-green-600 text-white py-1.5 rounded text-sm" for="modifier">
                            Modifier
                        </button>
                        <button class="flex-1 bg-red-500 text-white py-1.5 rounded text-sm" for="suppremier">
                            Supprimer
                        </button>
                    </div>
                </div>`

    ul.appendChild(li)
    if (element.quantity > 5) {
        document.querySelector(`#${element.id}`).classList.add('hidden')
        console.log("what")
    }

}
function EditForm(element) {
    const editForm = document.createElement('form')
    editForm.setAttribute('id','editForm')
    editForm.className = `fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-xl p-6 shadow-2xl`
    editForm.innerHTML = `<h2 class="font-bold text-xl mb-5">Modifier la plante</h2>

  <div class="grid grid-cols-1 gap-4 md:grid-cols-2">

    <div class="flex flex-col gap-1">
      <label class="text-sm font-bold">Nom</label>
      <input  value="${element.name}" class="text-sm border border-[#8ebdbf] rounded-md py-2 px-2 focus:outline-none">
      <span class="text-red-500 text-xs hidden">Error</span>
    </div>

    <div class="flex flex-col gap-1">
      <label class="text-sm font-bold">Nom scientifique</label>
      <input value="${element.scientificName}" class="text-sm border border-[#8ebdbf] rounded-md py-2 px-2 focus:outline-none" >
      <span class="text-red-500 text-xs hidden">Error</span>
    </div>

    <div class="flex flex-col gap-1">
      <label class="text-sm font-bold">Catégorie</label>
      <select class="text-sm border border-[#8ebdbf] rounded-md py-2 px-2 focus:outline-none">
        <option value="" disabled selected>Choisir la catégorie</option>
        <option>Plante d'intérieur</option>
        <option>Aromatique</option>
        <option>Arbre fruitier</option>
        <option>Succulente</option>
        <option>Plante ornementale</option>
      </select>
      <span class="text-red-500 text-xs hidden">Error</span>
    </div>

    <div class="flex flex-col gap-1">
      <label class="text-sm font-bold">Exposition</label>
      <select class="text-sm border border-[#8ebdbf] rounded-md py-2 px-2 focus:outline-none">
        <option value="" disabled selected>Choisir l'exposition</option>
        <option>Plein soleil</option>
        <option>Mi-ombre</option>
        <option>Ombre</option>
        <option>Lumière indirecte</option>
      </select>
      <span class="text-red-500 text-xs hidden">Error</span>
    </div>

    <div class="flex flex-col gap-1">
      <label class="text-sm font-bold">Arrosage</label>
      <select value="" class="text-sm border border-[#8ebdbf] rounded-md py-2 px-2 focus:outline-none">
        <option value="" disabled selected>Choisir l'arrosage</option>
        <option>Faible</option>
        <option>Modéré</option>
        <option>Fréquent</option>
      </select>
      <span class="text-red-500 text-xs hidden">Error</span>
    </div>

    <div class="flex flex-col gap-1">
      <label class="text-sm font-bold">Quantité</label>
      <input value="${element.quantity}" class="text-sm border border-[#8ebdbf] rounded-md py-2 px-2 focus:outline-none">
      <span class="text-red-500 text-xs hidden">Error</span>
    </div>

    <div class="flex flex-col gap-1">
      <label class="text-sm font-bold">Prix unitaire (DH)</label>
      <input value="${element.price}" class="text-sm border border-[#8ebdbf] rounded-md py-2 px-2 focus:outline-none">
      <span class="text-red-500 text-xs hidden">Error</span>
    </div>

    <div class="flex flex-col gap-1">
      <label class="text-sm font-bold">URL image (optionnelle)</label>
      <input class="text-sm border border-[#8ebdbf] rounded-md py-2 px-2 focus:outline-none">
      <span class="text-red-500 text-xs hidden">Error</span>
    </div>

  </div>

  <div class="flex gap-3 mt-6">
    <button class="flex-1 border border-gray-300 py-2 rounded-md font-bold">Annuler</button>
    <button class="flex-1 bg-[#123a27] text-white py-2 rounded-md font-extrabold">Enregistrer</button>
  </div>
`
return editForm
}
export { createLi , EditForm }