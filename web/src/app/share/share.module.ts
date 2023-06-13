import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrueOrFalsePipe } from './pipe/true-or-false.pipe';
import { TypeTransformPipe } from './pipe/type-transform.pipe';

/**
 *
 */
@NgModule({
  declarations: [TrueOrFalsePipe, TypeTransformPipe],
  imports: [
    CommonModule
  ],
  exports: [TrueOrFalsePipe, TypeTransformPipe]
})
export class ShareModule { }
