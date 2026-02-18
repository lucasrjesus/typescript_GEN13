const numerosOrdenados: Array<number> = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
 
const numerosRepetidos: Array<number> = [1, 2, 3, 1, 4, 5, 6, 2, 7, 8, 9, 3, 4, 10, 7];
 
const numerosDesordenados: Array<number> = [6, 7, 8, 1, 4, 5, 9, 10, 2, 3];
 
const estados: Array<string> = [
    "São Paulo",
    "Rio de Janeiro",
    "Minas Gerais",
    "Espirito Santo",
    "Rio Grande do Sul",
    "Santa Catarina",
    "Paraná"
];
 
const estadosRepetidos: Array<string> = [
    'São Paulo',
    'Rio de Janeiro',
    'Minas Gerais',
    'Espirito Santo',
    'São Paulo',
    'Rio de Janeiro',
    'São Paulo',
    'Rio de Janeiro',
];
 
const estadosCentroOeste: Array<string> = [
    'Goiás',
    'Mato Grosso',
    'Mato Grosso do Sul',
    'Brasília'
];
 

// Map
console.log("\nMultiplicar todos os elementos por 3");

const numeroMultiPor3 = numerosOrdenados.map(numero => numero * 3);

console.dir(numeroMultiPor3);

// Filter
console.log("\nListar todos os estados que possuem a palavra Rio");

const estadosRio = estados.filter(estado => estados.includes("Rio"));
 
console.dir(estadosRio);

const estadoTerminaSul = estados.filter(estado => estado.toUpperCase().endsWith("SUL"));

console.dir(estadoTerminaSul);

// reduce

console.log("\nListar todos os estados sem Repeticoes");

''