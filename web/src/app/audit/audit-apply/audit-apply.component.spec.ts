import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditApplyComponent } from './audit-apply.component';

describe('AuditApplyComponent', () => {
  let component: AuditApplyComponent;
  let fixture: ComponentFixture<AuditApplyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AuditApplyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AuditApplyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
