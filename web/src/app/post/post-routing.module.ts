import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddComponent } from './add/add.component';
import { EditComponent } from './edit/edit.component';
import { IndexComponent } from './index/index.component';
import {RouterModule, Routes} from '@angular/router';

const routes: Routes = [
  {
    path: '',
    component: IndexComponent,
    // date: {
    //   title: '首页',
    // }
  },
  {
    path: 'add',
    component: AddComponent ,
    // date: {
    //   title: '新增',
    // }
  },
  {
    path: 'edit',
    component: EditComponent,
    // date: {
    //   title: '编辑',
    // }
  }
];
@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})

export class PostRoutingModule {
}
