import {ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {CdkPortalOutlet, ComponentPortal} from '@angular/cdk/portal';
import {TermAddComponent} from '../term-add/term-add.component';
import {TermEditComponent} from '../term-edit/term-edit.component';
import {FormControl, FormGroup, ValidatorFn, Validators} from '@angular/forms';
import {MatDialog} from '@angular/material/dialog';
import {ActivatedRoute} from '@angular/router';
import {Subscription} from 'rxjs';
export interface DialogData {
  animal: string;
  name: string;
}

@Component({
  selector: 'app-term-software-hardware-teacher-index',
  templateUrl: './term-index.component.html',
  styleUrls: ['./term-index.component.css']
})
export class TermIndexComponent implements OnInit {
  routeQueryParams: Subscription | undefined;
  constructor(public dialog: MatDialog,
              private route: ActivatedRoute) { }

  // 动态表单demo
  baseFrom: any = [];
  formGroup = this.createFormGroup(this.baseFrom);
  formSelect = new FormControl(null);
  formGroupForAddField = new FormGroup({
    field: new FormControl('', [Validators.required]),
    role: new FormControl('', [Validators.required]),
  });
  studentField: any = [];
  teacherField: any = [];
  otherField: any = [];
  ngOnInit(): void {
    this.initBseForm();
    // @ts-ignore
    const sessionStorage =  JSON.parse(window.sessionStorage.getItem(this.formSelect.value));
    if (sessionStorage !== null) {
      for (const item of sessionStorage) {
        const pre = [
          {
            key: item,
            label: item,
            value: null,
            placeholder: '请输入' + item,
            validators: [Validators.required]
          }
        ];
        this.baseFrom = [...this.baseFrom, ...pre];
      }
    }
    this.formGroup = this.createFormGroup(this.baseFrom);
  }
  addField(formGroupForAddField: FormGroup): void {
    if (formGroupForAddField.get('field')?.value !== '' && formGroupForAddField.get('role')?.value !== '') {
      const role = formGroupForAddField.get('role')?.value;
      const field = formGroupForAddField.get('field')?.value;
      let addField: any = [];
      if (role === 'student') {
        this.studentField[this.studentField.length] = field;
        addField = this.studentField;
      } else if (role === 'teacher') {
        this.teacherField[this.teacherField.length] = field;
        addField = this.teacherField;
    } else if (role === 'other') {
      this.otherField[this.otherField.length] = field;
      addField = this.otherField;
    }
      window.sessionStorage.setItem(role, JSON.stringify(addField));
      this.ngOnInit();
    }
  }
  createFormGroup(options: any[]): FormGroup {
    const group: any = {};
    options.forEach(item => {
      group[item.key] = new FormControl(item.value, item.validators);
    });
    return new FormGroup(group);
  }
  deleteField(item: any): void {
    // @ts-ignore
    const sessionStorage =  JSON.parse(window.sessionStorage.getItem(this.formSelect.value));
    const role = this.formGroupForAddField.get('role')?.value;
    if (sessionStorage !== null) {
      this.deleteItemOfArr(sessionStorage, item);
      this.deleteItemOfArr(this.baseFrom, item);
      if (role === 'student')        { this.deleteItemOfArr(this.studentField, item);
      } else if (role === 'teacher') { this.deleteItemOfArr(this.teacherField, item);
      } else if (role === 'other')   { this.deleteItemOfArr(this.otherField, item); }
      window.sessionStorage.setItem(this.formSelect.value, JSON.stringify(sessionStorage));
    }
    this.ngOnInit();
  }
  deleteItemOfArr(ary: [], el: string): [] {
    // @ts-ignore
    const index = ary.indexOf(el);
    const delEle = ary.splice(index, 1);
    return ary;
  }
  formSelectChange(): void {
    this.ngOnInit();
  }
  initBseForm(): void {
    if (this.formSelect.value === null || this.formGroupForAddField === null) {
      this.formSelect.setValue('student');
      this.formGroupForAddField.get('role')?.setValue('student');
    }
    this.baseFrom = [
      {
        key: 'name',
        label: '姓名',
        value: null,
        placeholder: '请输入姓名',
        validators: [Validators.required]
      },
      {
        key: 'number',
        label: '手机号',
        value: null,
        placeholder: '请输入手机号',
        validators: [Validators.required]
      }
    ];
  }
  onSubmit(formGroup: FormGroup): void {
    console.log('formGroup', formGroup.value);
  }
  // 动态表单demo结束
}
