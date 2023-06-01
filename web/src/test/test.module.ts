import {NgModule} from '@angular/core';
import {UntypedFormBuilder, FormGroupDirective, FormsModule, NgForm, ReactiveFormsModule} from '@angular/forms';

const fb = new UntypedFormBuilder();
const formGroupDirective = new FormGroupDirective([], []);
formGroupDirective.form = fb.group({
  test: fb.control(null)
});

@NgModule({
  declarations: [
  ],
  imports: [
    ReactiveFormsModule,
    FormsModule,
  ],
  providers: [
    FormGroupDirective,
    UntypedFormBuilder,
    {provide: FormGroupDirective, useValue: formGroupDirective}
  ],
  exports: [
    ReactiveFormsModule,
    FormsModule
  ]
})
export class TestModule {
}
