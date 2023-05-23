import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import {OrganizationIndexComponent} from './organization-index/organization-index.component';

const routes: Routes = [
  {
    path: '',
    component: OrganizationIndexComponent
  }
];
@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ],
  exports: [
    RouterModule
  ]
})
export class OrganizationRoutingModule { }
