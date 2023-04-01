import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditIndexComponent } from './audit-index.component';

describe('AuditIndexComponent', () => {
  let component: AuditIndexComponent;
  let fixture: ComponentFixture<AuditIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AuditIndexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AuditIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
