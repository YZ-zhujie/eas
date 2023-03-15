import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-edit',
  templateUrl: './teacher-edit.component.html',
  styleUrls: ['./teacher-edit.component.css']
})
export class TeacherEditComponent implements OnInit {
  teacherId: number | undefined;

  constructor() { }

  ngOnInit(): void {
  }

  closeTask = () => {};

}
