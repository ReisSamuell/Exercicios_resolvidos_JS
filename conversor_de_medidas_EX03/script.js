let medida = parseFloat(prompt("Digite uma medida em metros: "))
conversao = parseInt(prompt("Voce deseja converter " + " M para qual unidade de medida?\n" + 
"Opção 1 - [mm]\n" +
"Opção 2 - [cm]\n" +
"Opção 3 - [dm]\n" +
"Opção 4 - [dam]\n" +
"Opção 5 - [hm]\n" +
"Opção 6 - [km]\n"))

switch(conversao){
    case 1:
        conversao = conversao * 1000
        alert("A conversão de " + medida + " M para mm é: " + conversao + " mm")
        break
    case 2:
        conversao = conversao * 100
        alert("A conversão de " + medida + " M para cm é: " + conversao + " cm")
        break
    case 3:
        conversao = conversao * 10
        alert("A conversão de " + medida + " M para dm é: " + conversao + " dm")
        break
    case 4:
        conversao = conversao / 10
        alert("A conversão de " + medida + " M para dam é: " + conversao + " dam")
        break
    case 5:
        conversao = conversao / 100
        alert("A conversão de " + medida + " M para hm é: " + conversao + " hm")
        bre
    case 6:
        conversao = conversao / 1000
        alert("A conversão de " + medida + " M para km é: " + conversao + " km")
        break
    default:
        alert("Voce não digitou um numero valido, tente novamente!")
}   

