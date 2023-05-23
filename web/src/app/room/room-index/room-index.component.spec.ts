import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoomIndexComponent } from './room-index.component';
import {ApiDemoModule} from '../../../api/api.demo.module';
import {HttpClient, HttpClientModule} from '@angular/common/http';
import {CommonModule} from '@angular/common';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('RoomIndexComponent', () => {
  let component: RoomIndexComponent;
  let fixture: ComponentFixture<RoomIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RoomIndexComponent ],
      imports: [
        ApiDemoModule,
        HttpClientTestingModule,
        CommonModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RoomIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    fixture.autoDetectChanges();
  });
});
