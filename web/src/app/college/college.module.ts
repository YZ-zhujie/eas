import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {CollegeRoutingModule} from './college-routing.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { CollegeStore } from './store/college.store';
import { AddComponent } from './add/add.component';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';

/**
 * 学院模块
 */

@NgModule({
  declarations: [IndexComponent, AddComponent],
  imports: [
    CommonModule,
    CollegeRoutingModule,
    YzPageModule,
    YzSizeModule,
    ReactiveFormsModule,
    FormsModule,
    DialogEntryModule
  ], providers: [
    CollegeStore
  ]
})
export class CollegeModule { }
