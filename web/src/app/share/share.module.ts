import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrueOrFalsePipe } from './pipe/true-or-false.pipe';
import { TypeTransformPipe } from './pipe/type-transform.pipe';
import { BaseComponentModule } from "./component/base-component/base-component.module";

/**
 *
 */
@NgModule({
  declarations: [TrueOrFalsePipe, TypeTransformPipe],
  imports: [
    CommonModule,
    BaseComponentModule
  ],
  exports: [TrueOrFalsePipe, TypeTransformPipe]
})
export class ShareModule { }
