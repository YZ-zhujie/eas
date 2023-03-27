import { NgModule } from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ClazzIndexComponent} from './clazz-index/clazz-index.component';


const routes: Routes = [
  {
    path: '',
    component: ClazzIndexComponent,
    data: {
      title: '首页'
    }
  },
];
@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class ClazzRoutingModule { }
