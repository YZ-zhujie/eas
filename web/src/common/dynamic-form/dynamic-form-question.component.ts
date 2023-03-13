import {Component, Input, OnInit} from '@angular/core';
import {QuestionBase} from '../../entity/dynamic-form/question-base';
import {FormGroup, FormGroupDirective} from '@angular/forms';

@Component({
  selector: 'app-dynamic-form-question',
  templateUrl: './dynamic-form-question.component.html',
  styleUrls: ['./dynamic-form-question.component.css']
})
export class DynamicFormQuestionComponent implements OnInit {

  constructor(private formgroupDirective: FormGroupDirective) { }

  form!: FormGroup;
  @Input() question!: QuestionBase<string>;
  // @Input() form!: FormGroup;


  get isValid(): boolean {
    return this.form.controls[this.question.key].valid;
  }

  ngOnInit(): void {
    this.form = this.formgroupDirective.control;
  }


}
