import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostIndexComponent } from './post-index.component';
import {ShareModule} from '../../share/share.module';
import {CommonModule} from '@angular/common';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {ApiDemoModule} from '../../../api/api.demo.module';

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
        ApiDemoModule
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
