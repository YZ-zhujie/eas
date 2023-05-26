import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccessRecordsIndexComponent } from './access-records-index.component';
<<<<<<< Updated upstream
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {CommonModule} from '@angular/common';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {YzPageComponent, YzSizeComponent} from '@yunzhi/ng-common';
=======
import {YzPageComponent, YzSizeComponent} from '@yunzhi/ng-common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {HttpClientModule} from '@angular/common/http';
>>>>>>> Stashed changes

describe('AccessRecordsIndexComponent', () => {
  let component: AccessRecordsIndexComponent;
  let fixture: ComponentFixture<AccessRecordsIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
<<<<<<< Updated upstream
      declarations: [ AccessRecordsIndexComponent, YzSizeComponent, YzPageComponent ],
      imports: [
        HttpClientTestingModule,
        CommonModule,
        ApiDemoModule,
        FormsModule,
        ReactiveFormsModule
=======
      declarations: [ AccessRecordsIndexComponent, YzPageComponent, YzSizeComponent ],
      imports: [
        FormsModule,
        ApiDemoModule,
        ReactiveFormsModule,
        HttpClientModule
>>>>>>> Stashed changes
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccessRecordsIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
