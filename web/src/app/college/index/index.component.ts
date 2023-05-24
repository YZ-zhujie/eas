import { Component, OnInit } from '@angular/core';
import {CollegeService} from '../../../service/college.service';
import {College} from '../../../entity/college';

/**
 * 学院管理
 */
@Component({
  selector: 'app-college-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {
  colleges = [] as College[];

  constructor(private collegeService: CollegeService) {

  }

  ngOnInit(): void {
    this.collegeService.getAll().subscribe(college => {
      this.colleges = college;
    });
  }

}
