const nome = prompt("Qual seu nome turista? ")
let opcao = prompt("Voce já visitou alguma cidade da região? [S/N]")


let cidade = ""
let qtd_cidades = 0

if (opcao === "S")
    while(true){
        let nome_cidade = prompt("Qual o nome da cidade que voce visitou")
        cidade = cidade + "Já visitou: " + nome_cidade + "\n"
        qtd_cidades += 1
        opcao = prompt("Mais alguma cidade [S/N]?")
        while ((opcao !== "S") && (opcao !== "N")){
            alert("Opção incorreta, tente novamente!")
            opcao = prompt("Mais alguma cidade [S/N]?")
        }
         if (opcao == "N"){
            break
        }
    }
alert(nome + " Você ja conheceu " + qtd_cidades + " Cidades: \n" +
cidade
)