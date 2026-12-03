function Critique(arr){
    let critique = 0;
    arr.forEach((items)=>{
        if(items.quantity<5){
                critique++
        }
    })
    return critique
}
function ref(arr){
    let refff = 0;
    arr.forEach((item)=>{
        if(item.quantity>0){
            refff++
        }
    })
    return refff
}

function getAdvice(temperature) {
    if (temperature >= 35) return "Chaleur extrême : arrosez le matin et le soir, et mettez les plantes à l'ombre."
    if (temperature >= 30) return "Forte chaleur : surveiller l'hydratation."
    if (temperature >= 20) return "Température idéale : arrosage normal."
    if (temperature >= 10) return "Temps frais : réduire l'arrosage."
    if (temperature >= 3)  return "Froid : arroser peu et protéger les plantes fragiles."
    return "Risque de gel : rentrer ou couvrir les plantes."
}

export {Critique,ref,getAdvice}






