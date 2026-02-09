import leia = require("readline-sync");

const valor: Set<number> = new Set <number>();

for(let i = 0; i< 10; i++){
    valor.add(leia.questionInt("Digite um numero: "));1
}

for(let n of valor){
    console.log(`A sequencia do set é ${n}`);
}