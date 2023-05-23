import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthorityRoleIndexComponent } from './authority-role-index.component';
import {CommonModule} from '@angular/common';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('AuthorityRoleIndexComponent', () => {
  let component: AuthorityRoleIndexComponent;
  let fixture: ComponentFixture<AuthorityRoleIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AuthorityRoleIndexComponent ],
      imports: [
        HttpClientTestingModule,
        ApiDemoModule,
        CommonModule
      ]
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
    fixture.autoDetectChanges();
  });
});
