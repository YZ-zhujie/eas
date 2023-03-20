import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicDropdownComponent } from './dynamic-dropdown.component';
import {TestModule} from '../../../../../test/test.module';
import {FormInfo} from '../../../../../entity/form-info';

describe('common => dynamic-form => field => DynamicDropdownComponent', () => {
  let component: DynamicDropdownComponent;
  let fixture: ComponentFixture<DynamicDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DynamicDropdownComponent ],
      imports: [
        TestModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicDropdownComponent);
    component = fixture.componentInstance;
    component.form = {
      key: 'test',
      label: '姓名',
      weight: 1,
      controlType: 'textbox',
      type: 'text',
      options: [
        {value: 1, label: '男'},
        {value: 0, label: '女'}
      ]
    } as FormInfo<any>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
