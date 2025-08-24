import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-add',
  standalone: false,
  templateUrl: './add.html',
  styleUrl: './add.css'
})

export class Add {
   @Output() tarefaAdicionada = new EventEmitter<string>();

  addTarefa(inputElement: HTMLInputElement) {
    const valorDoInput = inputElement.value.trim(); 

    if (valorDoInput) {
      this.tarefaAdicionada.emit(valorDoInput);
      inputElement.value = '';
      
      // Adicione esta linha para devolver o foco ao campo de texto
      inputElement.focus(); 
    }
  }
}