import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IndexComponent } from './index/index.component';
import { AddComponent } from './add/add.component';
import { EditComponent } from './edit/edit.component';
import {TermRoutingModule} from './term-routing.module';
import {DateModule} from '../../common/data/date.module';
import {PortalModule} from '@angular/cdk/portal';


/**
 * 学期模块
 */
@NgModule({
  declarations: [IndexComponent, AddComponent, EditComponent],
  imports: [
    CommonModule,
    TermRoutingModule,
    DateModule,
    PortalModule
  ]
})
export class TermModule { }
