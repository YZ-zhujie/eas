import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganizationIndexComponent } from './organization-index.component';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {CommonModule} from '@angular/common';
import {YzPageComponent, YzPageModule, YzSizeComponent} from '@yunzhi/ng-common';

describe('OrganizationIndexComponent', () => {
  let component: OrganizationIndexComponent;
  let fixture: ComponentFixture<OrganizationIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrganizationIndexComponent, YzSizeComponent, YzPageComponent ],
      imports: [
        CommonModule,
        HttpClientTestingModule,
        ApiDemoModule,
        YzPageModule,
        ReactiveFormsModule,
        FormsModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrganizationIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});

