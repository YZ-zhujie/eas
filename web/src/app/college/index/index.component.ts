import { Component, OnInit } from '@angular/core';
import { CollegeService } from '../../../service/college.service';
import { College } from '../../../entity/college';
import { environment } from '../../../environments/environment';
import { Page } from '@yunzhi/ng-common';
import { UntypedFormControl } from '@angular/forms';
import { CollegeStore } from '../store/college.store';
import { finalize } from 'rxjs/operators';
import { Department } from '../../../entity/department';
import { CommonService } from '../../../service/common.service';

/**
 * 学院管理
 */
@Component({
  selector: 'app-college-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {
  loadingDone = false;

  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  name = new UntypedFormControl();

  constructor(public collegeStore: CollegeStore,
              public commonService: CommonService) {

  }

  ngOnInit(): void {
    this.load();
  }

  onChangPage(page: number): void {
    this.param.page = page;
    this.load();
  }

  onChangSize(size: number): void {
    this.param.size = size;
    this.load();
  }

  load(): void {
    this.collegeStore.fetchCollegeList(this.param)
      .pipe(
        finalize(() => {
          this.loadingDone = true;
        }))
      .subscribe((data) => {
      }, (error) => {
        this.commonService.error(() => {});
      });
  }

  /**
   * 查询
   */
  onQuery(): void {
    this.param.name = this.name.value;
    this.load();
  }

  /**
   * 测试用例
   */
  onAdd(): void {
    const college = {
      name: '信息学院',
      department: {
        name: 'xx Department'
      } as Department
    } as College;
    this.collegeStore.addCollege(college).subscribe((data) => {
      this.commonService.success(() => {
      }, '新增成功');
    }, (error) => {
      this.commonService.error(() => {});
    });
  }

  /**
   * 测试用例
   */
  onUpdate(): void {
    const id = 1;
    const college = {
      name: '修改后的名字',
      department: {
        name: '修改后的名字'
      } as Department
    } as College;
    this.collegeStore.updateCollege(id, college).subscribe((data) => {
      this.commonService.success(() => {
      }, '更新成功');
    }, (error) => {
      this.commonService.error(() => {});
    });
  }

  onDelete(): void {
    const id = 1;
    this.collegeStore.deleteCollege(id).subscribe((data) => {
      this.commonService.success(() => {
      }, '删除成功');
    }, (error) => {
      this.commonService.error(() => {});
    });
  }
}
