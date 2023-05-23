import { Component, OnInit } from '@angular/core';
import {Grade} from '../../../entity/grade';
import {GradeService} from '../../../service/grade.service';
/**
 * 年级列表index
 */
@Component({
  selector: 'app-grade-index',
  templateUrl: './grade-index.component.html',
  styleUrls: ['./grade-index.component.css']
})
export class GradeIndexComponent implements OnInit {
  grades = [] as Grade[];
  constructor(private gradeService: GradeService) { }

  ngOnInit(): void {
    this.gradeService.getAll().subscribe( grades => {
      this.grades = grades;
      console.log(this.grades);
    });
  }

}
