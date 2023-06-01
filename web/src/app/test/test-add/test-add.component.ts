import {Component, OnInit, ViewChild} from '@angular/core';
import {UntypedFormControl, UntypedFormGroup} from '@angular/forms';
@Component({
  selector: 'app-test-add',
  templateUrl: './test-add.component.html',
  styleUrls: ['./test-add.component.css']
})
export class TestAddComponent implements OnInit {
  formGroup = new UntypedFormGroup({
    name: new UntypedFormControl(''),
    age: new UntypedFormControl(''),
    number: new UntypedFormControl(''),
  });
  constructor() { }
  ngOnInit(): void { }
  onSubmit(formGroup: any): void {
    console.log('formGroup', formGroup.value);
  }
}
