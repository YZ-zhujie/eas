import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganizationIndexComponent } from './organization-index.component';

describe('OrganizationIndexComponent', () => {
  let component: OrganizationIndexComponent;
  let fixture: ComponentFixture<OrganizationIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OrganizationIndexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrganizationIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

