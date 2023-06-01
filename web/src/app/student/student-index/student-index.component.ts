import {Component, OnInit} from '@angular/core';
import {environment} from '../../../environments/environment';
import {Page} from '@yunzhi/ng-common';
import {UntypedFormControl} from '@angular/forms';
import {Student} from '../../../entity/student';
import {StudentService} from '../../../service/student.service';
/**
 * 学生列表index
 */
@Component({
  selector: 'app-student-index',
  templateUrl: './student-index.component.html',
  styleUrls: ['./student-index.component.css']
})
export class StudentIndexComponent implements OnInit {

  param = {
    name: '',
    page: 0,
    size: environment.size
  };
  page = new Page<Student>();
  name = new UntypedFormControl();
  constructor(private studentService: StudentService) { }

  ngOnInit(): void {
    this.load();
  }

  onChangeSize(size: number): void{
    this.param.size = size;
    this.load();
  }

  load(): void {
    this.studentService.page(this.param).subscribe( students => {
      this.page = students;
    });
  }

  onChangePage(page: number): void {
    this.param.page = page;
    this.load();
  }

  onQuery(): void{
    this.param.name = this.name.value;
    this.load();
  }
}
