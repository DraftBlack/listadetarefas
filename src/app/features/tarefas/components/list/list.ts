import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-list',
  standalone: false,
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List {
 @Input() id:string | undefined;
 @Input() descricao:string | undefined;
 @Output()  tarefaDeletada = new EventEmitter();
 @Output()  tarefaConcluida = new EventEmitter();
 concluida:boolean= false;

 delTarefa(){
   if (this.id) { 
    this.tarefaDeletada.emit(this.id);
  }
 }
 checkTarefa(){
   if (this.id) { 
    this.concluida=true;
    this.tarefaConcluida.emit(this.id);
  }
 }

}
