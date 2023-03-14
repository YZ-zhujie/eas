import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {TermRoutingModule} from './term-routing.module';
import {DateModule} from '../../common/data/date.module';
import {PortalModule} from '@angular/cdk/portal';
import { TermIndexComponent } from './term-index/term-index.component';
import {TermAddComponent} from './term-add/term-add.component';
import { TermEditComponent } from './term-edit/term-edit.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';


/**
 * 学期模块
 */
@NgModule({
  declarations: [TermIndexComponent, TermAddComponent, TermEditComponent],
  imports: [
    MatDialogModule,
    CommonModule,
    TermRoutingModule,
    DateModule,
    PortalModule,
    ReactiveFormsModule,
    MatButtonModule
  ],
  providers: [
    { provide: MatDialogRef, useValue: {} },
  ],
})
export class TermModule { }
