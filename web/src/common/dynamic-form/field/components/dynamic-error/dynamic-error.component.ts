import {Component, Input, OnInit} from '@angular/core';
import {FormInfo} from '../../../../../entity/form-info';
import {UntypedFormGroup, FormGroupDirective} from '@angular/forms';

@Component({
  selector: 'app-dynamic-error',
  templateUrl: './dynamic-error.component.html',
  styleUrls: ['./dynamic-error.component.css']
})
export class DynamicErrorComponent implements OnInit {

  @Input() form!: FormInfo<any>;
  formGroup!: UntypedFormGroup;

  constructor(private fgDirective: FormGroupDirective) { }

  ngOnInit(): void {
    this.formGroup = this.fgDirective.control;
  }

  isShowError(): boolean {
    const formControl = this.formGroup.controls[this.form.key];
    return formControl.dirty && formControl.invalid;
  }

}
