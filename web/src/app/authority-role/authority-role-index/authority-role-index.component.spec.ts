import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthorityRoleIndexComponent } from './authority-role-index.component';

describe('AuthorityRoleIndexComponent', () => {
  let component: AuthorityRoleIndexComponent;
  let fixture: ComponentFixture<AuthorityRoleIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AuthorityRoleIndexComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AuthorityRoleIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('should create', () => {
    expect(component).toBeTruthy();
  });
});
