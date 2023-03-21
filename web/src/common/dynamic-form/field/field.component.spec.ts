import {ComponentFixture, inject, TestBed} from '@angular/core/testing';

import { FieldComponent } from './field.component';
import {TestModule} from '../../../test/test.module';
import {FormInfo} from '../../../entity/form-info';

describe('common => dynamic-form => field => FieldComponent', () => {
  let component: FieldComponent;
  let fixture: ComponentFixture<FieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FieldComponent ],
      imports: [
        TestModule,
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FieldComponent);
    component = fixture.componentInstance;
    component.form = {
      key: 'name',
      label: '姓名',
      weight: 1,
      controlType: 'textbox',
      type: 'text',
      options: [
        {value: '1', label: '男'},
        {value: '0', label: '女'}
      ]
    } as FormInfo<any>;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
