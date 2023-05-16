import {NgModule} from '@angular/core';
import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {DialogEntryComponent} from './dialog-entry.component';

@NgModule({
  declarations: [
    DialogEntryComponent
  ],
  imports: [
    MatDialogModule
  ],
  providers: [
    {provide: MatDialogRef, useValue: {}},
  ],
  exports: [
    DialogEntryComponent
  ]
})
export class DialogEntryModule {
}
