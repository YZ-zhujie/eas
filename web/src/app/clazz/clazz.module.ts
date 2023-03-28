import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ClazzIndexComponent} from './clazz-index/clazz-index.component';
import {ClazzRoutingModule} from './clazz-routing.module';
import {ClazzAddComponent} from './clazz-add/clazz-add.component';
import {ClazzEditComponent} from './clazz-edit/clazz-edit.component';
import {ReactiveFormsModule} from '@angular/forms';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';


/**
 * 班级模块
 */
@NgModule({
  declarations: [ClazzIndexComponent, ClazzAddComponent, ClazzEditComponent],
  imports: [
    CommonModule,
    ClazzRoutingModule,
    DialogEntryModule,
    ReactiveFormsModule,
  ]
})
export class ClazzModule {
}
