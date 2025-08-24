import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})

export class App {
  tarefas = [
    {
    id: '1',
    descricao: 'Tarefa 01',
    status: ''
    },
    {
    id: '2',
    descricao: 'Tarefa 02',
    status: ''
    },
    {
    id: '3',
    descricao: 'Tarefa 03',
    status: ''
    }
  ];
 concluidas:number=0;

  atualizaTarefas(idDel: string ){
     this.tarefas = this.tarefas.filter(tarefa => tarefa.id !== idDel);
    console.log(`Tarefa com ID ${idDel} deletada.`);
      this.concluidas = this.tarefas.filter(tarefa => tarefa.status === 'concluida').length;  
  }
  
  concluiTarefa(idCheck:string){
        const tarefaParaAtualizar = this.tarefas.find(tarefa => tarefa.id === idCheck);
         if (tarefaParaAtualizar) {
          tarefaParaAtualizar.status = 'concluida';
         }
         this.concluidas = this.tarefas.filter(tarefa => tarefa.status === 'concluida').length; 
         console.log(this.tarefas);
         console.log(this.concluidas);
  }
  
  adicionaTarefa(descricao: string){
    let novoId=0;
    if(this.tarefas.length==0){
      novoId = 1;
    }else{
      novoId = Number(((this.tarefas[this.tarefas.length-1]).id))+1;
    }
      const novaTarefa = {
      id: novoId.toString(),
      descricao: descricao,
      status: ''
    };
    this.tarefas.push(novaTarefa);
    console.log(this.tarefas);
  }
}
