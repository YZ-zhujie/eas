import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {TermRoutingModule} from './term-routing.module';
import {DateModule} from '../../common/data/date.module';
import { TermIndexComponent } from './term-index/term-index.component';
import {TermAddComponent} from './term-add/term-add.component';
import { TermEditComponent } from './term-edit/term-edit.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import {DialogEntryModule} from '../../common/dialog-entry/dialog-entry.module';


/**
 * 学期模块
 */
@NgModule({
  declarations: [TermIndexComponent, TermAddComponent, TermEditComponent],
  imports: [
    CommonModule,
    TermRoutingModule,
    DateModule,
    ReactiveFormsModule,
    MatButtonModule,
    DialogEntryModule,
    MatDialogModule
  ],
})
export class TermModule { }
