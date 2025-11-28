const nome_personagem_atk = prompt("Digite o nome do personagem que vai realizar o ATAQUE: ")
const power_atk = parseFloat(prompt("Qual é o poder de atk: "))
const nome_personagem_dfs = prompt("Digite o nome do personagem que vai realizar a DESESA: ")
let health =  parseFloat(prompt("Quanto o " + nome_personagem_dfs + " tem de vida ? "))
const defense = parseFloat(prompt("Quanto o " + nome_personagem_dfs + " possui de defesa ?"))
const shieldInput = prompt(nome_personagem_dfs + " possui escudo S / N ?").trim()
const shield = shieldInput.charAt(0).toUpperCase()

let dano = 0

if ((power_atk > defense) && (shield == "N")){
    dano = power_atk - defense
    health =- dano
    alert("O " + nome_personagem_atk + " Atacou o " + nome_personagem_dfs + 
" Causando " + dano + " de dono deixando " + nome_personagem_dfs + " com " + health + " de vida")
    
}else if ((power_atk > defense) && (shield == "S")){
    dano = (power_atk - defense) / 2
    alert("O " + nome_personagem_atk + " Atacou o " + nome_personagem_dfs + 
" Causando " + dano + " de dono deixando " + nome_personagem_dfs + " com " + health + " de vida")
    
}else if (power_atk <= defense){
    dano = 0
    alert("O " + nome_personagem_atk + " Atacou o " + nome_personagem_dfs + 
" Causando " + dano + " de dono deixando " + nome_personagem_dfs + " com " + health + " de vida")
}





sfs