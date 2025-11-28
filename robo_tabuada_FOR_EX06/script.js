let numero = parseInt(prompt("Qual numero voce deseja saber a tabuada ? "))

let tabuada = ""

for (let i = 1; i < 21; i++){
    tabuada = tabuada + numero + " x " + i + " = " + (numero * i) + "\n"
}

alert(tabuada)
