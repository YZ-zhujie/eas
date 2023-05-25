import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IndexComponent } from './index.component';
import {CommonModule} from '@angular/common';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {YzPageComponent, YzPageModule, YzSizeComponent, YzSizeModule} from '@yunzhi/ng-common';
import {ShareModule} from '../../share/share.module';

describe('DepartmentalPosition -> IndexComponent', () => {
  let component: IndexComponent;
  let fixture: ComponentFixture<IndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IndexComponent, YzPageComponent, YzSizeComponent ],
      imports: [
        CommonModule,
        HttpClientTestingModule,
        FormsModule,
        ApiDemoModule,
        ReactiveFormsModule,
        YzSizeModule,
        YzPageModule,
        ShareModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
