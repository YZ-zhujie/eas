import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabCourseIndexComponent } from './lab-course-index.component';

describe('LabCourseIndexComponent', () => {
  let component: LabCourseIndexComponent;
  let fixture: ComponentFixture<LabCourseIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LabCourseIndexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LabCourseIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('should create', () => {
    expect(component).toBeTruthy();
  });
});
