import { Component, OnInit } from '@angular/core';
import {UntypedFormControl, UntypedFormGroup} from '@angular/forms';

@Component({
  selector: 'app-clazz-add',
  templateUrl: './clazz-add.component.html',
  styleUrls: ['./clazz-add.component.css']
})
export class ClazzAddComponent implements OnInit {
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
