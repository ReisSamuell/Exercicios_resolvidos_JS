alert("BEM VINDO A CALCULADORA 3000")
const primeiro_numero = prompt("Digite o primeiro numero: ")
const segundo_numero = prompt("Digite o segundo numero: ")

const num1 = parseFloat(primeiro_numero)
const num2 = parseFloat(segundo_numero)

const soma = num1 + num2
const subtracao = num1 - num2
const multplicacao = num1 * num2
const divisao = num1 / num2

alert("=========== RESULTADOS ===========\n" +
"Soma: " + soma + "\n" +
"Subitração: " + subtracao + "\n" +
"Multiplicação: " + multplicacao + "\n" +
"Divisão: " + divisao)