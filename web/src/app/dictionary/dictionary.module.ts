import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DictionaryIndexComponent } from './dictionary-index/dictionary-index.component';

/**
 * 字典模块
 */

@NgModule({
  declarations: [DictionaryIndexComponent],
  imports: [
    CommonModule
  ]
})
export class DictionaryModule { }
