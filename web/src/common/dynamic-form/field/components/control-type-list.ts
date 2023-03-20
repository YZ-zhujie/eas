import {DynamicTextboxComponent} from './dynamic-textbox/dynamic-textbox.component';
import {DynamicRadioComponent} from './dynamic-radio/dynamic-radio.component';
import {DynamicDropdownComponent} from './dynamic-dropdown/dynamic-dropdown.component';
import {DynamicCheckboxComponent} from './dynamic-checkbox/dynamic-checkbox.component';
import {DynamicFormControlInterface} from '../../../../interface/dynamic-form.interface';

export const DynamicControlsRecords: Record<string, DynamicFormControlInterface> = {
  textbox: DynamicTextboxComponent,
  radio: DynamicRadioComponent,
  dropdown: DynamicDropdownComponent,
  checkbox: DynamicCheckboxComponent
};

