import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccessRecordsIndexComponent } from './access-records-index/access-records-index.component';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
<<<<<<< Updated upstream
=======
import {ReactiveFormsModule} from '@angular/forms';
>>>>>>> Stashed changes

/**
 * 访问记录模块
 */
@NgModule({
  declarations: [AccessRecordsIndexComponent],
  imports: [
    CommonModule,
    YzSizeModule,
<<<<<<< Updated upstream
    YzPageModule
=======
    YzPageModule,
    ReactiveFormsModule
>>>>>>> Stashed changes
  ]
})
export class AccessRecordsModule { }
