import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {Routes, RouterModule} from '@angular/router';
import {RoomIndexComponent} from './room-index/room-index.component';

const routes: Routes = [
  {
    path: '',
    component: RoomIndexComponent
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
export class RoomRoutingModule { }
