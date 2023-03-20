import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicTextboxComponent } from './dynamic-textbox.component';
import {TestModule} from '../../../../../test/test.module';
import {FormInfo} from '../../../../../entity/form-info';

describe('common => dynamic-form => field => DynamicTextboxComponent', () => {
  let component: DynamicTextboxComponent;
  let fixture: ComponentFixture<DynamicTextboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DynamicTextboxComponent ],
      imports: [
        TestModule
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicTextboxComponent);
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
