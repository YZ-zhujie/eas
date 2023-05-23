import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthorityRoleIndexComponent } from './authority-role-index.component';
import {CommonModule} from '@angular/common';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {YzPageComponent, YzSizeComponent} from '@yunzhi/ng-common';
import {FormsModule} from '@angular/forms';

describe('AuthorityRoleIndexComponent', () => {
  let component: AuthorityRoleIndexComponent;
  let fixture: ComponentFixture<AuthorityRoleIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AuthorityRoleIndexComponent, YzPageComponent, YzSizeComponent ],
      imports: [
        HttpClientTestingModule,
        ApiDemoModule,
        CommonModule,
        FormsModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AuthorityRoleIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
