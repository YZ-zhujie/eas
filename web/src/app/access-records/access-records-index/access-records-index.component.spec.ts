import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccessRecordsIndexComponent } from './access-records-index.component';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {CommonModule} from '@angular/common';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {YzPageComponent, YzSizeComponent} from '@yunzhi/ng-common';

describe('AccessRecordsIndexComponent', () => {
  let component: AccessRecordsIndexComponent;
  let fixture: ComponentFixture<AccessRecordsIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AccessRecordsIndexComponent, YzSizeComponent, YzPageComponent ],
      imports: [
        HttpClientTestingModule,
        CommonModule,
        ApiDemoModule,
        FormsModule,
        ReactiveFormsModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccessRecordsIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
