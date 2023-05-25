import {ComponentFixture, TestBed} from '@angular/core/testing';

import {ClazzEditComponent} from './clazz-edit.component';
import {RouterTestingModule} from '@angular/router/testing';

describe('ClazzEditComponent', () => {
  let component: ClazzEditComponent;
  let fixture: ComponentFixture<ClazzEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClazzEditComponent],
      imports: [RouterTestingModule]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ClazzEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
