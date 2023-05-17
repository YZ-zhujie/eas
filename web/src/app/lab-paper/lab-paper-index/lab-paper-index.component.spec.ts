import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabPaperIndexComponent } from './lab-paper-index.component';

describe('LabPaperIndexComponent', () => {
  let component: LabPaperIndexComponent;
  let fixture: ComponentFixture<LabPaperIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LabPaperIndexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LabPaperIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('should create', () => {
    expect(component).toBeTruthy();
  });
});
