
do{
    var opcao = prompt("Escolha uma da opções: \n" +
        "[1] Dizer (Olá Mundo)\n" +
        "[2] Dizer (Eu gosto de JavaScript)\n" +
        "[3] Estou gostando de estudar FullStack\n" +
        "[4] Sair"
    )

    switch(opcao){
        case "1":
            alert("Olá Mundo")
            break
        
        case "2":
            alert("Eu gosto de JavaScript")
            break

        case "3":
            alert("Estou gostando de estudar FullStack")
            break

        case "4":
            alert("Fechando o programa...")
            break

        default:
            alert("Opção invalida")
    }
}while(opcao !== "4") // O que tem que acontecer para continuar execultando o código