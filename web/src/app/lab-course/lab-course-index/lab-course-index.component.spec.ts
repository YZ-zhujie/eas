import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabCourseIndexComponent } from './lab-course-index.component';
import {CommonModule} from '@angular/common';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {ApiDemoModule} from '../../../api/api.demo.module';

describe('LabCourseIndexComponent', () => {
  let component: LabCourseIndexComponent;
  let fixture: ComponentFixture<LabCourseIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LabCourseIndexComponent ],
      imports: [
        CommonModule,
        YzPageModule,
        FormsModule,
        ReactiveFormsModule,
        YzSizeModule,
        HttpClientTestingModule,
        ApiDemoModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LabCourseIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
