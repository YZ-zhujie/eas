import { Component, OnInit } from '@angular/core';
import {UntypedFormControl, UntypedFormGroup} from '@angular/forms';

@Component({
  selector: 'app-test-edit',
  templateUrl: './test-edit.component.html',
  styleUrls: ['./test-edit.component.css']
})
export class TestEditComponent implements OnInit {
  formGroup = new UntypedFormGroup({
    name: new UntypedFormControl(''),
    age: new UntypedFormControl(''),
    number: new UntypedFormControl(''),
  });
  constructor() { }
  ngOnInit(): void {
  }
  onSubmit(formGroup: any): void {
    console.log('formGroup', formGroup.value);
  }
}
