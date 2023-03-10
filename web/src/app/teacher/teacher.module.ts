import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {TeacherRoutingModule} from './teacher-routing.module';
import { AddComponent } from './add/add.component';
import { EditComponent } from './edit/edit.component';
import {PortalModule} from '@angular/cdk/portal';
import {YzMaskModule} from '../../common/yz-mask/yz-mask.module';
import {YzModalModule} from '../../common/yz-modal/yz-modal.module';
import {DynamicFormModule} from '../../common/dynamic-form/dynamic-form.module';


/**
 * 教师模块
 */
@NgModule({
  declarations: [IndexComponent, AddComponent, EditComponent],
  imports: [
    CommonModule,
    TeacherRoutingModule,
    PortalModule,
    YzMaskModule,
    YzModalModule,
    DynamicFormModule
  ]
})
export class TeacherModule { }
