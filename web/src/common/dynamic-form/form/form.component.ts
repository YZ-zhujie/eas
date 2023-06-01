import {Component, Input, OnInit} from '@angular/core';
import {UntypedFormControl, UntypedFormGroup, Validators} from '@angular/forms';
import {FormInfo} from '../../../entity/form-info';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent implements OnInit {

  formGroup!: UntypedFormGroup;

  @Input() forms: FormInfo<any>[] = [];

  constructor() { }

  ngOnInit(): void {
    this.formGroup = this.toFormGroup(this.forms as FormInfo<any>[]);
  }

  onSubmit(): void {
    console.log('onSubmit', this.formGroup.value);
  }

  toFormGroup(forms: FormInfo<any>[]): UntypedFormGroup {
    const group: any = {};

    forms.forEach(form => {
      group[form.key] = form.rule.required ?
        new UntypedFormControl(form.value || '', Validators.required) :
        new UntypedFormControl(form.value || '');
    });
    return new UntypedFormGroup(group);
  }
}
