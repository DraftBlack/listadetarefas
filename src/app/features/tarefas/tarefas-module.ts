import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Add } from './components/add/add'
import { List } from './components/list/list'
import { Info } from './components/info/info'


@NgModule({
  declarations: [
    Add,
    List,
    Info
  ],
  imports: [
    CommonModule
  ],
  exports: [
    Add,
    List,
    Info
  ]
})
export class TarefasModule { }
