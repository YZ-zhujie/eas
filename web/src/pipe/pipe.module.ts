import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatusPipePipe } from './status-pipe.pipe';
import { AuditResultPipe } from './audit-result.pipe';
import { NodeTypePipe } from './node-type.pipe';



@NgModule({
  declarations: [StatusPipePipe, AuditResultPipe, NodeTypePipe],
  exports: [
    StatusPipePipe,
    AuditResultPipe,
    NodeTypePipe
  ],
  imports: [
    CommonModule
  ]
})
export class PipeModule { }
