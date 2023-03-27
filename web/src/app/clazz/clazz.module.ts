import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ClazzIndexComponent} from './clazz-index/clazz-index.component';
import {ClazzRoutingModule} from './clazz-routing.module';


/**
 * 班级模块
 */
@NgModule({
  declarations: [ClazzIndexComponent],
  imports: [
    CommonModule,
    ClazzRoutingModule,
  ]
})
export class ClazzModule {
}
