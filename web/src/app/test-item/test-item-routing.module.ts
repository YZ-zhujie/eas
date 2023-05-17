import {RouterModule, Routes} from '@angular/router';
import {NgModule} from '@angular/core';
import {TestItemIndexComponent} from './test-item-index/test-item-index.component';


const routes: Routes = [
  {
    path: '',
    component: TestItemIndexComponent,
    data: {
      title: '首页'
    },
  }
];


@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class TestItemRoutingModule{ }
