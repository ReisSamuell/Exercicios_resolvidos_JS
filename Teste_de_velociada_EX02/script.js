// Escreva um programa em javascript que permita inserir o nome e a velocidade de dois veículos e 
// exiba na tela uma mensagem dizendo qual dos dois é mais rápido (ou que as velocidades são iguais se este for o caso)

const name_car_one = prompt("Digite o nome do carro 1: ")
const speed_car_one = parseInt(prompt("Qual é a velocidade do " + name_car_one + " (Carro 1): ")) 
const name_car_two = prompt("Digite o nome do carro 2: ")
const speed_car_two = parseInt(prompt("Qual é a velocidade do " + name_car_two + " (Carro 2): "))

if (speed_car_one > speed_car_two) {
    let most_speed = name_car_one + "pois é o carro mais rápido!"
    alert(
    "Se fosse apostada uma corrida entre o " + name_car_one + " e " + name_car_two +
    "\nQuem sairia vencedor é o " + most_speed)
} else if (speed_car_one < speed_car_two){
    most_speed = name_car_two + " pois é o carro mais rápido!"
    alert(
    "Se fosse apostada uma corrida entre o" + name_car_one + " e " + name_car_two +
    "\nQuem sairia vencedor é o " + most_speed)
} else {
    alert("A corrida entre " + name_car_one + " e " + name_car_two + " Acabaria empatada, pois os dois tem a mesma velocidade!") 
}