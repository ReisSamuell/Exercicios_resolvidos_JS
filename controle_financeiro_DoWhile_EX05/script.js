let nome = prompt("Qual é o nome do proprietario(a) da conta: ")
let qtd_inicial = parseFloat(prompt("Qual é a quantidade inicial de dinheiro que a conta possui: (apenas numeros) "))

do{
    var opcao = parseInt(prompt(nome + " Deseja realizar alguma operação:\n" +
    "Saldo: R$" + qtd_inicial + "\n\n" +
    "[1] Saque\n" +
    "[2] Desposito\n" +
    "[3] Sair"
    ))

    switch(opcao){
        case 1:
            var qtd_sacada = parseFloat(prompt("Quanto você deseja sacar ?: "))
            if (qtd_sacada < qtd_inicial){
                qtd_inicial -= qtd_sacada
            } else {
                alert("Você não tem saldo suficiente para sacar esse valor, tente outro valor!")
            }
            break
        case 2:
            var qtd_depositada = parseFloat(prompt("Quanto você deseja depositar?"))
            qtd_inicial += qtd_depositada
            break
        case 3:
            alert("Encerrando o sistema\n\n" + 
            "Saldo final: R$" + qtd_inicial)
            break
        default:
            alert("Opção invalida, tente novamete!")
    }
} while(opcao !== 3)