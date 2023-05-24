import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MajorIndexComponent } from './major-index.component';
import {YzPageComponent, YzPageModule, YzSizeComponent, YzSizeModule} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {HttpClientModule} from '@angular/common/http';

describe('MajorIndexComponent', () => {
  let component: MajorIndexComponent;
  let fixture: ComponentFixture<MajorIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MajorIndexComponent, YzSizeComponent, YzPageComponent ],
      imports: [
        FormsModule,
        ApiDemoModule,
        ReactiveFormsModule,
        HttpClientModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MajorIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
