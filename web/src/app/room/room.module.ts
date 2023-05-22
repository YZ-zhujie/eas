import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoomIndexComponent } from './room-index/room-index.component';
import {RoomRoutingModule} from './room-routing.module';


/**
 * 教室模块
 */
@NgModule({
  declarations: [RoomIndexComponent],
  imports: [
    CommonModule,
    RoomRoutingModule
  ]
})
export class RoomModule { }
