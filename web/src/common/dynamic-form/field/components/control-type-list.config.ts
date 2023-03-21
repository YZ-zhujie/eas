import {DynamicTextboxComponent} from './dynamic-textbox/dynamic-textbox.component';
import {DynamicRadioComponent} from './dynamic-radio/dynamic-radio.component';
import {DynamicDropdownComponent} from './dynamic-dropdown/dynamic-dropdown.component';
import {DynamicCheckboxComponent} from './dynamic-checkbox/dynamic-checkbox.component';
import {DynamicFormControlInterface} from '../../../../interface/dynamic-form.interface';

// 自定义组件配置类

export const DynamicControlsRecords: Record<string, DynamicFormControlInterface> = {
  // @ts-ignore
  textbox: DynamicTextboxComponent,
  // @ts-ignore
  radio: DynamicRadioComponent,
  // @ts-ignore
  dropdown: DynamicDropdownComponent,
  // @ts-ignore
  checkbox: DynamicCheckboxComponent
};

export const DynamicOptionControls: string[] = [
  'radio',
  'dropdown'
];

