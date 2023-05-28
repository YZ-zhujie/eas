import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DictionaryIndexComponent } from './dictionary-index/dictionary-index.component';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {RouterModule} from '@angular/router';

/**
 * 字典模块
 */

@NgModule({
  declarations: [DictionaryIndexComponent],
  imports: [
    CommonModule,
    YzPageModule,
    FormsModule,
    RouterModule,
    YzSizeModule,
    ReactiveFormsModule
  ]
})
export class DictionaryModule { }
