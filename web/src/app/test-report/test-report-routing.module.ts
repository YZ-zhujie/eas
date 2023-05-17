// @ts-ignore
import { NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {TestReportIndexComponent} from './test-report-index/test-report-index.component';


const routes: Routes = [
  {
    path: '',
    component: TestReportIndexComponent,
    data: {
      title: '首页'
    }
  }
];
@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [ ]
})
export class TestReportRoutingModule {}
