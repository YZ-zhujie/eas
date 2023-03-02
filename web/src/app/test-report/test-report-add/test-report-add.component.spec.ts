import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestReportAddComponent } from './test-report-add.component';

describe('TestReportAddComponent', () => {
  let component: TestReportAddComponent;
  let fixture: ComponentFixture<TestReportAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TestReportAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TestReportAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
