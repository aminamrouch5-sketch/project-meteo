function createLi(element,ul) {
    let li = document.createElement('li')

    li.className = 'w-[300px] bg-white rounded-xl shadow border border-gray-200 overflow-hidden'
    li.innerHTML = `<li class="w-[300px] bg-white rounded-xl shadow border border-gray-200 overflow-hidden">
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
                        <button class="flex-1 bg-green-600 text-white py-1.5 rounded text-sm">
                            Modifier
                        </button>
                        <button class="flex-1 bg-red-500 text-white py-1.5 rounded text-sm">
                            Supprimer
                        </button>
                    </div>
                </div>`

        ul.appendChild(li)
        if(element.quantity>5){
            document.querySelector(`#${element.id}`).classList.add('hidden')
        }
}
export{createLi}