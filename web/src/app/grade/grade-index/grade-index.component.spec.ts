import { ComponentFixture, TestBed } from '@angular/core/testing';
import {GradeIndexComponent} from './grade-index.component';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {CommonModule, DatePipe} from '@angular/common';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {YzPageComponent, YzSizeComponent} from '@yunzhi/ng-common';


describe('GradeIndexComponent', () => {
  let component: GradeIndexComponent;
  let fixture: ComponentFixture<GradeIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GradeIndexComponent, YzSizeComponent, YzPageComponent ],
      imports: [
        HttpClientTestingModule,
        CommonModule,
        ApiDemoModule,
        FormsModule,
        ReactiveFormsModule
      ],
      providers: [
        DatePipe
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GradeIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
