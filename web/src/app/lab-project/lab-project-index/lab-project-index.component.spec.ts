import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabProjectIndexComponent } from './lab-project-index.component';
import {YzPageComponent, YzPageModule, YzSizeComponent, YzSizeModule} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {CommonModule} from '@angular/common';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('LabProjectIndexComponent', () => {
  let component: LabProjectIndexComponent;
  let fixture: ComponentFixture<LabProjectIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LabProjectIndexComponent, YzSizeComponent, YzPageComponent ],
      imports: [
        FormsModule,
        ApiDemoModule,
        CommonModule,
        YzPageModule,
        YzSizeModule,
        ReactiveFormsModule,
        HttpClientTestingModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LabProjectIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
