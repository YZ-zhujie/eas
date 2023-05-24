import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SoftwareHardwareIndexComponent } from './software-hardware-index/software-hardware-index.component';
import { SoftwareHardwareAddComponent } from './software-hardware-add/software-hardware-add.component';
import { SoftwareHardwareEditComponent } from './software-hardware-edit/software-hardware-edit.component';
import {SoftwareHardwareRoutingModule} from './software-hardware-routing.module';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';


/**
 * 软硬件模块
 */
@NgModule({
  declarations: [SoftwareHardwareIndexComponent, SoftwareHardwareAddComponent, SoftwareHardwareEditComponent],
  imports: [
    CommonModule,
    SoftwareHardwareRoutingModule,
    DialogEntryModule,
    YzSizeModule,
    YzPageModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class SoftwareHardwareModule { }
