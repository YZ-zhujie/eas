import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoomIndexComponent } from './room-index/room-index.component';


/**
 * 教室模块
 */
@NgModule({
  declarations: [RoomIndexComponent],
  imports: [
    CommonModule
  ]
})
export class RoomModule { }
