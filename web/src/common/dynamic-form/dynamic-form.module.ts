import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {DynamicFormQuestionComponent} from './dynamic-form-question.component';
import {ReactiveFormsModule} from '@angular/forms';
import {DynamicFormComponent} from './dynamic-form.component';



@NgModule({
  declarations: [DynamicFormQuestionComponent, DynamicFormComponent],
  exports: [
    DynamicFormComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule
  ]
})
export class DynamicFormModule { }
