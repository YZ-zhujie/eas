import { Component, OnInit } from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';

@Component({
  selector: 'app-test-edit',
  templateUrl: './test-edit.component.html',
  styleUrls: ['./test-edit.component.css']
})
export class TestEditComponent implements OnInit {
  formGroup = new FormGroup({
    name: new FormControl(''),
    age: new FormControl(''),
    number: new FormControl(''),
  });
  constructor() { }
  ngOnInit(): void {
  }
  onSubmit(formGroup: any): void {
    console.log('formGroup', formGroup.value);
  }
}
