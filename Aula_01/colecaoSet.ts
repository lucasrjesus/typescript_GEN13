import leia = require("readline-sync");

const cores: Set<string> = new Set<string>();

cores.add("Azul");
cores.add("Amarelo");
cores.add("Azul");
cores.add("Verde");
cores.add("Vermelho");

console.table(cores);

// Verifica se o elemento existe
console.log("Acor Verde existe? ", cores.has("Verde"));

// Deletar elemento
cores.delete("Azul");

