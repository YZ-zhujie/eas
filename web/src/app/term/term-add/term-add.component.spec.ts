import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TermAddComponent } from './term-add.component';
import {RouterModule} from '@angular/router';
import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';

describe('TermAddComponent', () => {
  let component: TermAddComponent;
  let fixture: ComponentFixture<TermAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TermAddComponent ],
      imports: [ RouterModule ],
      providers: [
        { provide: MatDialogRef, useValue: {} },
      ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TermAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
