import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {Route, RouterModule, Routes} from '@angular/router';
import * as path from 'path';
import {IndexComponent} from './index/index.component';

const routes: Routes = [
  {
    path: '',
    component: IndexComponent
  }
];
@NgModule({
  imports: [
    RouterModule.forChild (routes)
  ],
  exports: [RouterModule]
})
export class TagRoutingModule { }
