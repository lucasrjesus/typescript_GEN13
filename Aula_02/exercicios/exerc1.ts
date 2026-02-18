import leia from "readline-sync";
import { Queue } from "../Queue";

const clientes = new Queue<string>();

let opcao: number;

do{
    console.log("*****************************************");
    console.log("1 - Adicionar Clientes na Fila");
    console.log("2 - Listar todos os Clientes");
    console.log("3 - Retirar Cliente da Fila");
    console.log("0 - Sair");
    console.log("*****************************************");
    opcao = leia.questionInt("Entre com a opcao desejada: ")

    switch (opcao){
        case 1:
          let nome = leia.question("Digite o nome: ");
          clientes.enqueue(nome);
          console.log("Fila: ");
          clientes.printQueue();
          console.log("Cliente Adicionado!");
        break;
        case 2:
            console.log("Lista de Clientes na Fila: ")
            clientes.printQueue();
        break;
        case 3:
            if (clientes.isEmpty()){
                console.log("A fila está vazia!");
            }else{
                clientes.dequeue();
                console.log("Fila: ");
                clientes.printQueue;
                console.log("O cliente foi Chamado!");
            }
        break;
        case 0:
            console.log("Programa Finalizado!")
        break;
    }
}while (opcao !== 0)





