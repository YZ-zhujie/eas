import {NgModule} from '@angular/core';
import {FormBuilder, FormGroupDirective, FormsModule, NgForm, ReactiveFormsModule} from '@angular/forms';

const fb = new FormBuilder();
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
    FormBuilder,
    {provide: FormGroupDirective, useValue: formGroupDirective}
  ],
  exports: [
    ReactiveFormsModule,
    FormsModule
  ]
})
export class TestModule {
}
