import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TermIndexComponent } from './term-index.component';
import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {CommonModule} from '@angular/common';
import {TermRoutingModule} from '../term-routing.module';
import {DateModule} from '../../../common/data/date.module';
import {PortalModule} from '@angular/cdk/portal';
import {ReactiveFormsModule} from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {RouterTestingModule} from '@angular/router/testing';

describe('TermIndexComponent', () => {
  let component: TermIndexComponent;
  let fixture: ComponentFixture<TermIndexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TermIndexComponent ],
      imports: [
        MatDialogModule,
        RouterTestingModule
      ],
      providers: [
        { provide: MatDialogRef, useValue: {} },
      ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TermIndexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
