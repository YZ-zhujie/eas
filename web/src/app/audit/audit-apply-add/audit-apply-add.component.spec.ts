import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditApplyAddComponent } from './audit-apply-add.component';

describe('AuditApplyAddComponent', () => {
  let component: AuditApplyAddComponent;
  let fixture: ComponentFixture<AuditApplyAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AuditApplyAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AuditApplyAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
