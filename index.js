
const fs = require("fs");
const texto = fs.readFileSync("adventofcode.txt", "utf8");
const ArquivoLista = texto.split("\n");
let relogio = 50
let senha = 0

// 
for (let indice in ArquivoLista){
    const linha = ArquivoLista[indice].trim()
    
    const letra = linha[0]

    if (letra == "R"){
        const num = Number(linha.replace("R",""))
        relogio = relogio + num
        if (relogio>99){
            relogio = relogio % 100
        }
        if (relogio == 0){
            senha++
        }
    }
    if (letra=="L"){
        const num = Number(linha.replace("L",""))
        relogio = relogio - num
        
        if (relogio<0){
            relogio = (relogio + 100) % 100
        }
        
        if (relogio == 0){
            senha++
        }
        
    }
    
}
console.log(senha) 