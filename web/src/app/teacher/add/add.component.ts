import {Component, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {QuestionBase} from '../../../entity/dynamic-form/question-base';
import {QuestionService} from '../../../service/question.service';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent implements OnInit {

  questions$: Observable<QuestionBase<any>[]>;

  closeTask = () => {};

  constructor(private questionService: QuestionService) {
    this.questions$ = this.questionService.getQuestions();
  }

  ngOnInit(): void {
  }

}
