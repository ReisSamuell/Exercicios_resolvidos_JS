let palavra = prompt("Qual palavra você deseja saber se é um PLONDROMO ? ")

let polindromo = ""

for(let i = palavra.length - 1 ; i >= 0; i--){
    polindromo = polindromo + palavra[i]
} 

if(palavra === polindromo){
    alert(palavra + " É um polidromo\n" +
    "Lida da esquerda para direita: " + palavra + "\n" +
    "lida de direita para esquerda: " + polindromo
    )
}else{
    alert(palavra + " Não é um polindromo.\n" +
    "Como ela fica lida da direita para esquerda: " + polindromo
     )
}
