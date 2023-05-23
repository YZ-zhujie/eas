import { ComponentFixture, TestBed } from '@angular/core/testing';
import {GradeIndexComponent} from './grade-index.component';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {CommonModule, DatePipe} from '@angular/common';
import {ApiDemoModule} from '../../../api/api.demo.module';


describe('GradeIndexComponent', () => {
  let component: GradeIndexComponent;
  let fixture: ComponentFixture<GradeIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GradeIndexComponent ],
      imports: [
        HttpClientTestingModule,
        CommonModule,
        ApiDemoModule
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
