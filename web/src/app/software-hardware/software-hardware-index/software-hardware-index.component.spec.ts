import {ComponentFixture, TestBed} from '@angular/core/testing';

import {SoftwareHardwareIndexComponent} from './software-hardware-index.component';
import {CommonModule} from '@angular/common';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {YzPageComponent, YzPageModule, YzSizeComponent} from '@yunzhi/ng-common';
import {AuthorityRoleIndexComponent} from '../../authority-role/authority-role-index/authority-role-index.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

describe('software-hardware -> SoftwareHardwareIndexComponent', () => {
  let component: SoftwareHardwareIndexComponent;
  let fixture: ComponentFixture<SoftwareHardwareIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SoftwareHardwareIndexComponent, YzPageComponent, YzSizeComponent],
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
    fixture = TestBed.createComponent(SoftwareHardwareIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
