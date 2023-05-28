import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScheduleIndexComponent } from './schedule-index.component';
import {CommonModule} from '@angular/common';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('ScheduleIndexComponent', () => {
  let component: ScheduleIndexComponent;
  let fixture: ComponentFixture<ScheduleIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ScheduleIndexComponent ],
      imports: [
        CommonModule,
        ApiDemoModule,
        FormsModule,
        YzSizeModule,
        YzPageModule,
        HttpClientTestingModule,
        ReactiveFormsModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ScheduleIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
