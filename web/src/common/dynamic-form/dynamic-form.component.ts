import {Component, Input, OnInit} from '@angular/core';
import {QuestionBase} from '../../entity/dynamic-form/question-base';
import {FormArray, FormBuilder, FormGroup} from '@angular/forms';
import {QuestionControlService} from '../../service/question-control.service';

@Component({
  selector: 'app-dynamic-form',
  templateUrl: './dynamic-form.component.html',
  styleUrls: ['./dynamic-form.component.css']
})
export class DynamicFormComponent implements OnInit {

  @Input() questions: QuestionBase<string>[] | null = [];
  form!: FormGroup;
  payLoad = '';

  constructor(private qcs: QuestionControlService,
              private fb: FormBuilder) {
  }

  ngOnInit(): void {
    this.form = this.qcs.toFormGroup(this.questions as QuestionBase<string>[]);
    this.form.addControl('aliases', this.fb.array([
      this.fb.control('')
    ]));
  }

  addAlias(): void {
    this.aliases.push(this.fb.control(''));
  }

  get aliases(): FormArray {
    return this.form.get('aliases') as FormArray;
  }


  onSubmit(): void {
    this.payLoad = JSON.stringify(this.form.getRawValue());
  }
}
