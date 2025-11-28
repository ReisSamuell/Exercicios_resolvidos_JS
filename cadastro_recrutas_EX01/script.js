let bem_vindo = alert("Seja bem vindo ao curso recruta!\n" + "Vamos começar seu cadastro!")

const primeiro_nome = prompt("Digite seu primeiro nome: ")
const segundo_nome = prompt("Digite seu segundo nome: ")
const campo_de_estudo = prompt("Qual seu campo de estudo? ")
const data_de_nascimento = prompt("Qual sua data de nascimento?(Separe a data com /) ")

const ano_nascimento = parseInt(data_de_nascimento.split("/")[2]) // pega a data digitada, separa em lista toda vez que aparecve "/" e dps pega a terceira lista [ano]
const ano_atual = new Date().getFullYear() // Pega a data atual dia /mes /ano
const idade = ano_atual - ano_nascimento

let cadastro = alert("Seja bem vindo recruta " + primeiro_nome + " " + segundo_nome + "\nSeu campo de estudo vai ser: " + campo_de_estudo +
"\nIdade: " + idade + " Anos")