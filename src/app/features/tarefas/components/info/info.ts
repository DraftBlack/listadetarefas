import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-info',
  standalone: false,
  templateUrl: './info.html',
  styleUrl: './info.css'
})
export class Info {
  @Input() totalTarefas:number | undefined ;
  @Input() totalConcluidas:number | undefined;
}
