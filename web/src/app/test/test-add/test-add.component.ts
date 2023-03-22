import {Component, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
@Component({
  selector: 'app-test-add',
  templateUrl: './test-add.component.html',
  styleUrls: ['./test-add.component.css']
})
export class TestAddComponent implements OnInit {
  formGroup = new FormGroup({
    name: new FormControl(''),
    age: new FormControl(''),
    number: new FormControl(''),
  });
  constructor() { }
  ngOnInit(): void { }
  onSubmit(formGroup: any): void {
    console.log('formGroup', formGroup.value);
  }
}
