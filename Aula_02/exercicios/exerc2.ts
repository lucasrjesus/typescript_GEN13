import leia from "readline-sync";
import { Stack } from "../Stack";

const livros = new Stack<string>();
let opcao: number;

do{
    console.log("*****************************************");
    console.log("1 - Adicionar livro na pilha");
    console.log("2 - Listar todos os Livros");
    console.log("3 - Retirar Livro da Pilha");
    console.log("0 - Sair");
    console.log("*****************************************");

    opcao = leia.questionInt("Entre com a opcao desejada: ");

    switch (opcao) {
        case 1:
            const nome = leia.question("Digite o nome do livro: ");
            livros.push(nome);
            console.log("Pilha: ");
            livros.printStack();
            console.log("Livro Adicionado!");
            break;
        case 2:
            if (livros.isEmpty()){
                console.log("A pilha esta vazia!");
            }else{
                livros.printStack();
            }   
            break;
        case 3:
            if (livros.isEmpty()) {
                console.log("\nA Pilha está vazia!");
            } else {
                livros.pop();
                console.log("\nPilha: ");
                livros.printStack();
                console.log("\nUm Livro foi retirado da pilha!");
            }
            break;

        case 0:
            console.log("\nPrograma Finalizado!");
            break;

        default:
            console.log("\nOpção inválida!");
            break;
    }
} while (opcao !== 0);
