import {ComponentFixture, TestBed} from '@angular/core/testing';

import {TeacherIndexComponent} from './teacher-index.component';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {YzPageComponent, YzSizeComponent} from '@yunzhi/ng-common';
import {CommonModule} from '@angular/common';

describe('teacher -> IndexComponent', () => {
  let component: TeacherIndexComponent;
  let fixture: ComponentFixture<TeacherIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TeacherIndexComponent, YzPageComponent, YzSizeComponent],
      imports: [
        FormsModule,
        ReactiveFormsModule,
        HttpClientTestingModule,
        ApiDemoModule,
        CommonModule
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TeacherIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
