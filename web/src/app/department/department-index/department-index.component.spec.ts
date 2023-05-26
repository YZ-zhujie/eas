import { ComponentFixture, TestBed } from '@angular/core/testing';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {CommonModule} from '@angular/common';
import {YzPageComponent, YzPageModule, YzSizeComponent} from '@yunzhi/ng-common';
import {DepartmentIndexComponent} from './department-index.component';
import {ShareModule} from '../../share/share.module';

describe('DepartmentIndexComponent', () => {
  let component: DepartmentIndexComponent;
  let fixture: ComponentFixture<DepartmentIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DepartmentIndexComponent, YzSizeComponent, YzPageComponent ],
      imports: [
        CommonModule,
        HttpClientTestingModule,
        ApiDemoModule,
        YzPageModule,
        ReactiveFormsModule,
        FormsModule,
        ShareModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DepartmentIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});

