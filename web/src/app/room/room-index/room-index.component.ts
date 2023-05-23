import { Component, OnInit } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Room} from '../../../entity/room';
import {RoomService} from '../../../service/room.service';

/**
 * 教室列表 index
 */
@Component({
  selector: 'app-room-index',
  templateUrl: './room-index.component.html',
  styleUrls: ['./room-index.component.css']
})
export class RoomIndexComponent implements OnInit {

  //教室列表
  rooms = [] as Room[];
  constructor(private roomService: RoomService) {

  }

  ngOnInit(): void {
    this.roomService.getAll()
      .subscribe(room => {
        this.rooms = room;
      });
  }
}
