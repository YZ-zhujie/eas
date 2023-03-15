import { NgModule } from '@angular/core';
import { PostAddComponent } from './post-add/post-add.component';
import { PostEditComponent } from './post-edit/post-edit.component';
import { PostIndexComponent } from './post-index/post-index.component';
import {RouterModule, Routes} from '@angular/router';

const routes: Routes = [
  {
    path: '',
    component: PostIndexComponent,
    data: {
      title: '首页'
    }
  },
  {
    path: 'add',
    component: PostAddComponent,
    data: {
      title: '新增',
    }
  },
  {
    path: 'software-hardware-teacher-edit',
    component: PostEditComponent,
    data: {
      title: '编辑',
    }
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
