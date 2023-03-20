import {AfterViewInit, Component, Input, OnInit, ViewChild} from '@angular/core';
import {FormInfo} from '../../../entity/form-info';
import {FormGroup, FormGroupDirective} from '@angular/forms';
import {CdkPortalOutlet, ComponentPortal} from '@angular/cdk/portal';
import {DynamicFormControlInterface} from '../../../interface/dynamic-form.interface';
import {DynamicControlsRecords} from './components/control-type-list';
import {ComponentType} from '@angular/cdk/portal/portal';

@Component({
  selector: 'app-field',
  templateUrl: './field.component.html',
  styleUrls: ['./field.component.css']
})
export class FieldComponent implements OnInit, AfterViewInit {

  @ViewChild('virtualContainer', {read: CdkPortalOutlet})
  virtualContainer!: CdkPortalOutlet;

  @Input() form!: FormInfo<any>;
  formGroup!: FormGroup;
  record = DynamicControlsRecords;
  portal: ComponentPortal<DynamicFormControlInterface> | undefined;

  constructor(private fgDirective: FormGroupDirective) { }

  ngOnInit(): void {
    this.formGroup = this.fgDirective.control;
  }

  ngAfterViewInit(): void {
    const component = this.record[this.form.controlType];
    if (component !== undefined) {
      const componentPortal = new ComponentPortal(component as ComponentType<any>);
      const ref = this.portal?.attach(componentPortal);
      (ref?.instance as DynamicFormControlInterface).form;
    }
  }

}
