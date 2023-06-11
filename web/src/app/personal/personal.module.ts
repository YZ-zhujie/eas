import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import {FormsModule} from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import {PersonalRoutingModule} from './personal-routing.module';

/**
 * 个人中心模块
 */
@NgModule({
  declarations: [IndexComponent],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    PersonalRoutingModule
  ],
})
export class PersonalModule { }
