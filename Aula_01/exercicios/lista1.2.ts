import leia = require("readline-sync");

const cores: Array<number> = new Array <number>(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

let numeroProcurado = (leia.questionInt("Digite o numero que deseja encontrar: "));

let posicao = cores.indexOf(numeroProcurado);

if(posicao !== -1){
    console.log(`O numero ${numeroProcurado} está na posicao ${posicao}`);
}else{
    console.log(`O numero ${numeroProcurado} nao foi encontrado!`);
}