import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NoComponent } from './no/no.component';
import { RoomIndexComponent } from './room-index/room-index.component';


/**
 * 教室模块
 */
@NgModule({
  declarations: [NoComponent, RoomIndexComponent],
  imports: [
    CommonModule
  ]
})
export class RoomModule { }
