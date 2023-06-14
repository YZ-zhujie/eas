import {Component, OnDestroy, OnInit} from '@angular/core';
import { College } from '../../../entity/college';
import { environment } from '../../../environments/environment';
import { Page } from '@yunzhi/ng-common';
import { UntypedFormControl } from '@angular/forms';
import { CollegeStore } from '../store/college.store';
import { finalize, takeUntil } from 'rxjs/operators';
import { Department } from '../../../entity/department';
import { CommonService } from '../../../service/common.service';
import { BaseComponentComponent } from "../../share/component/base-component/base-component.component";
import {CollegeService} from '../../../service/college.service';

/**
 * 学院管理
 */
@Component({
  selector: 'app-college-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent extends BaseComponentComponent implements OnInit, OnDestroy {

  pageData: Page<College>

  loadingDone = false;

  param = {
    page: 0,
    size: environment.size,
    name: ''
  };

  name = new UntypedFormControl();

  constructor(public collegeStore: CollegeStore,
              public collegeService: CollegeService,
              public commonService: CommonService) {
    super();
  }

  ngOnInit(): void {
    this.collegeStore
      // get cache, and get new data when data has change
      .select(CollegeStore.pageData)
      .pipe(takeUntil(this.ngOnDestroy$))
      .subscribe({
        next: data => {
          this.pageData = data;
        }
      });

    this.collegeStore
      .select(CollegeStore.data)
      .subscribe({
        next: (data) => {
          console.log(data);
        },
      });
    this.fetchCollegeList();
  }

  onChangPage(page: number): void {
    this.param.page = page;
    this.fetchCollegeList();
  }

  onChangSize(size: number): void {
    this.param.size = size;
    this.fetchCollegeList();
  }

  fetchCollegeList(): void {
    this.loadingDone = false;
    this.collegeStore.fetchCollegeList(this.param)
      .pipe(
        finalize(() => {
          this.loadingDone = true;
        }));
  }

  /**
   * 查询
   */
  onQuery(): void {
    this.param.name = this.name.value;
    this.fetchCollegeList();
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
    this.collegeStore.addCollege(college).subscribe({
      next: (data) => {
        this.commonService.success(() => {
        }, '新增成功');
      }, error: (error) => {
        this.commonService.error(() => {
        });
      }
    })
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
    this.collegeStore.updateCollege(id, college).subscribe({
      next: (data) => {
        this.commonService.success(() => {
        }, '更新成功');
      }, error: (error) => {
        this.commonService.error(() => {
        });
      }
    })
  }

  onDelete(college: College): void {
    this.collegeStore.deleteCollege(college.id).subscribe({
      next: (data) => {
        this.commonService.success(() => {
        }, '删除成功');
      }, error: (error) => {
        this.commonService.error(() => {
        });
      }
    })
  }
}
