import { Component, OnInit } from '@angular/core';
import {environment} from '../../../environments/environment';
import {UntypedFormControl} from '@angular/forms';
import {Page} from '@yunzhi/ng-common';
import {DictionaryService} from '../../../service/dictionary.service';
import {Dictionary} from '../../../entity/dictionary';

/**
 * 字典index
 */
@Component({
  selector: 'app-dictionary-index',
  templateUrl: './dictionary-index.component.html',
  styleUrls: ['./dictionary-index.component.css']
})
export class DictionaryIndexComponent implements OnInit {

  param = {
    page: 0,
    size: environment.size,
    name: ''
  };
  name = new UntypedFormControl();
  page = new Page<Dictionary>();
  constructor(private dictionaryService: DictionaryService) { }

  ngOnInit(): void {
    this.load();
  }

  onChangePage(page: number): void {
    this.param.page = page;
    this.load();
  }

  load(): void {
    this.dictionaryService.page(this.param).subscribe(dictionary => {
      this.page = dictionary;
    }, error => {
      console.log('错误');
    });
  }

  onChangeSize(size: number): void {
    this.param.size = size;
    this.load();
  }
  onQuery(): void {
    this.param.name = this.name.value;
    this.load();
  }

}
