import {RouterModule, Routes} from '@angular/router';

import {NgModule} from '@angular/core';
import {OrganizationIndexComponent} from './organization-index/organization-index.component';


const routes: Routes = [
  {
    path: '',
    component: OrganizationIndexComponent,
    data: {
      title: '首页'
    }
  }
];
@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: []
})
export class OrganizationRoutingModule {}
