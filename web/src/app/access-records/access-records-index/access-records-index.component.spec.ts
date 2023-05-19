import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccessRecordsIndexComponent } from './access-records-index.component';

describe('AccessRecordsIndexComponent', () => {
  let component: AccessRecordsIndexComponent;
  let fixture: ComponentFixture<AccessRecordsIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AccessRecordsIndexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccessRecordsIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('should create', () => {
    expect(component).toBeTruthy();
  });
});
