import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestReportIndexComponent } from './test-report-index.component';

describe('TestReportIndexComponent', () => {
  let component: TestReportIndexComponent;
  let fixture: ComponentFixture<TestReportIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TestReportIndexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TestReportIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
