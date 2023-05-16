import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicRadioComponent } from './dynamic-radio.component';
import {TestModule} from '../../../../../test/test.module';
import {FormInfo} from '../../../../../entity/form-info';

describe('common => dynamic-form => field => DynamicRadioComponent', () => {
  let component: DynamicRadioComponent;
  let fixture: ComponentFixture<DynamicRadioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DynamicRadioComponent ],
      imports: [
        TestModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicRadioComponent);
    component = fixture.componentInstance;
    component.form = {
      key: 'test',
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
