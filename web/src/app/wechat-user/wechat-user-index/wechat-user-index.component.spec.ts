import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WechatUserIndexComponent } from './wechat-user-index.component';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';

describe('WechatUserIndexComponent', () => {
  let component: WechatUserIndexComponent;
  let fixture: ComponentFixture<WechatUserIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WechatUserIndexComponent ],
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
    fixture = TestBed.createComponent(WechatUserIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
