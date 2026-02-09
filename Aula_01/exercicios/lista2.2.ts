import leia = require("readline-sync");

const valor: Set<number> = new Set <number>([2, 5, 1, 3, 4, 9, 7, 8, 10, 6 ]);

let consulta = leia.questionInt("Digite um numero para procura: ");


    if(valor.has(consulta)){
        console.log(`O numero ${consulta} foi encontrado`);
    }else{
        console.log(`O numero ${consulta} nao foi encontrado!`);
    }
