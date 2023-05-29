import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserRoleIndexComponent } from './user-role-index.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';

describe('UserRoleIndexComponent', () => {
  let component: UserRoleIndexComponent;
  let fixture: ComponentFixture<UserRoleIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserRoleIndexComponent ],
      imports: [
        FormsModule,
        ReactiveFormsModule,
        CommonModule,
        HttpClientTestingModule,
        ApiDemoModule,
        YzSizeModule,
        YzPageModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserRoleIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
