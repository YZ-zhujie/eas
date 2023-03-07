import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import { AddComponent } from './add/add.component';
import { EditComponent } from './edit/edit.component';
import {SoftwareHardwareRoutingModule} from './software-hardware-routing.module';
import {YzMaskModule} from '../../common/yz-mask/yz-mask.module';
import {YzModalModule} from '../../common/yz-modal/yz-modal.module';


/**
 * 软硬件模块
 */
@NgModule({
  declarations: [IndexComponent, AddComponent, EditComponent],
  imports: [
    CommonModule,
    SoftwareHardwareRoutingModule,
    YzMaskModule,
    YzModalModule
  ]
})
export class SoftwareHardwareModule { }
