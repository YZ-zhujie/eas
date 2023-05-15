import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule, Routes} from '@angular/router';
import {GradeIndexComponent} from './grade-index/grade-index.component';


const routes: Routes = [
  {
    path: '',
    component: GradeIndexComponent
  }
  ];
@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [
    RouterModule
  ]
})
export class GradeRoutingModule { }
