import {Component, Input, OnInit} from '@angular/core';
import {FormGroup, FormGroupDirective} from '@angular/forms';
import {FormInfo} from '../../../../../entity/form-info';
import {DynamicFormControlInterface} from '../../../../../interface/dynamic-form.interface';

@Component({
  selector: 'app-dynamic-textbox',
  templateUrl: './dynamic-textbox.component.html',
  styleUrls: ['./dynamic-textbox.component.scss']
})
export class DynamicTextboxComponent implements OnInit, DynamicFormControlInterface {

  @Input() form!: FormInfo<any>;
  formGroup!: FormGroup;

  constructor(private fgDirective: FormGroupDirective) { }

  ngOnInit(): void {
    this.formGroup = this.fgDirective.control;
  }



}
