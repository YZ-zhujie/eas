import {Component, Input, OnInit} from '@angular/core';
import {UntypedFormGroup, FormGroupDirective} from '@angular/forms';
import {FormInfo} from '../../../../../entity/form-info';
import {DynamicFormControlInterface} from '../../../../../interface/dynamic-form.interface';

@Component({
  selector: 'app-dynamic-dropdown',
  templateUrl: './dynamic-dropdown.component.html',
  styleUrls: ['./dynamic-dropdown.component.scss']
})
export class DynamicDropdownComponent implements OnInit, DynamicFormControlInterface {

  form!: FormInfo<any>;
  formGroup!: UntypedFormGroup;

  constructor(private fgDirective: FormGroupDirective) { }

  ngOnInit(): void {
    this.formGroup = this.fgDirective.control;
  }

}
