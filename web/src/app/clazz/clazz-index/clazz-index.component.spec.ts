import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClazzIndexComponent } from './clazz-index.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {HttpClientModule} from '@angular/common/http';
import {YzPageComponent, YzPageModule, YzSizeComponent, YzSizeModule} from '@yunzhi/ng-common';
import {NgModule} from '@angular/core';

describe('clazz->ClazzIndexComponent', () => {
  let component: ClazzIndexComponent;
  let fixture: ComponentFixture<ClazzIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ClazzIndexComponent, YzPageComponent, YzSizeComponent ],
      imports: [
        FormsModule,
        CommonModule,
        ApiDemoModule,
        HttpClientModule,
        YzSizeModule,
        YzPageModule,
        ReactiveFormsModule,
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClazzIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
