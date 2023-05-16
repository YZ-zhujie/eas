import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicErrorComponent } from './dynamic-error.component';
import {TestModule} from '../../../../../test/test.module';
import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/compiler';
import {FormInfo} from '../../../../../entity/form-info';

describe('common => dynamic-form => field => DynamicErrorComponent', () => {
  let component: DynamicErrorComponent;
  let fixture: ComponentFixture<DynamicErrorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DynamicErrorComponent ],
      imports: [
        TestModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicErrorComponent);
    component = fixture.componentInstance;
    component.form = {
      key: 'test',
      label: '姓名',
      weight: 1,
      controlType: 'textbox',
      type: 'text'
    } as FormInfo<any>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
