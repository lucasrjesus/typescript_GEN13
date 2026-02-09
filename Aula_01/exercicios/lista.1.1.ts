import leia = require("readline-sync");

const cores: Array<string> = new Array <string>();

for(let i = 0; i < 5; i++){
    cores.push(leia.question("Digite uma cor: "));
}

console.log(cores);

cores.sort();

for(let cor of cores){
    console.log(cor)
}



