import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-schedule-edit',
  templateUrl: './teacher-edit.component.html',
  styleUrls: ['./teacher-edit.component.css']
})
export class TeacherEditComponent implements OnInit {
  teacherId: number | undefined;

  constructor() { }

  ngOnInit(): void {
  }

}
