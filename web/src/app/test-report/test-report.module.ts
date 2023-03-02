import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestReportIndexComponent } from './test-report-index/test-report-index.component';
import { TestReportAddComponent } from './test-report-add/test-report-add.component';
import { TestReportEditComponent } from './test-report-edit/test-report-edit.component';
import { TestReportRoutingModule} from './test-report-routing.module';


/**
 * 实验报告模块
 */
@NgModule({
  declarations: [TestReportIndexComponent, TestReportAddComponent, TestReportEditComponent],
  imports: [
    CommonModule,
    TestReportRoutingModule
  ]
})
export class TestReportModule { }
