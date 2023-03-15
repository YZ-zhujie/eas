import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SoftwareHardwareIndexComponent } from './software-hardware-index/software-hardware-index.component';
import { SoftwareHardwareAddComponent } from './software-hardware-add/software-hardware-add.component';
import { SoftwareHardwareEditComponent } from './software-hardware-edit/software-hardware-edit.component';
import {SoftwareHardwareRoutingModule} from './software-hardware-routing.module';
import {YzMaskModule} from '../../common/yz-mask/yz-mask.module';
import {YzModalModule} from '../../common/yz-modal/yz-modal.module';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';


/**
 * 软硬件模块
 */
@NgModule({
  declarations: [SoftwareHardwareIndexComponent, SoftwareHardwareAddComponent, SoftwareHardwareEditComponent],
  imports: [
    CommonModule,
    SoftwareHardwareRoutingModule,
    DialogEntryModule
  ]
})
export class SoftwareHardwareModule { }
