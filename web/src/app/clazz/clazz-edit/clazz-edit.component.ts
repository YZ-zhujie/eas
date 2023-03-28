import { Component, OnInit } from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';

@Component({
  selector: 'app-clazz-edit',
  templateUrl: './clazz-edit.component.html',
  styleUrls: ['./clazz-edit.component.css']
})
export class ClazzEditComponent implements OnInit {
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
