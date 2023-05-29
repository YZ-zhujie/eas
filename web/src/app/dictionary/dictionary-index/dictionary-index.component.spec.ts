import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DictionaryIndexComponent } from './dictionary-index.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';

describe('DictionaryIndexComponent', () => {
  let component: DictionaryIndexComponent;
  let fixture: ComponentFixture<DictionaryIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DictionaryIndexComponent ],
      imports: [
        FormsModule,
        ReactiveFormsModule,
        HttpClientTestingModule,
        ApiDemoModule,
        YzPageModule,
        YzSizeModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DictionaryIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
