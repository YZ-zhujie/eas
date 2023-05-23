import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostIndexComponent } from './post-index.component';
import {ShareModule} from '../../share/share.module';
import {CommonModule} from '@angular/common';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';

describe('PostIndexComponent', () => {
  let component: PostIndexComponent;
  let fixture: ComponentFixture<PostIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostIndexComponent ],
      imports: [
        ShareModule,
        CommonModule,
        HttpClientTestingModule,
        ApiDemoModule,
        YzSizeModule,
        YzPageModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PostIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
