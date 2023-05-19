import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {TagRoutingModule} from './tag-routing.module';

/**
 * 标签模块
 */
@NgModule({
  declarations: [IndexComponent],
  imports: [
    CommonModule,
    TagRoutingModule
  ]
})
export class TagModule { }
