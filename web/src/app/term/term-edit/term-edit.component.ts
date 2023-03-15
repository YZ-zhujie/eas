import { Component, OnInit } from '@angular/core';
import {MatDialogRef} from '@angular/material/dialog';
import {TermAddComponent} from '../term-add/term-add.component';

@Component({
  selector: 'app-term-software-hardware-teacher-edit',
  templateUrl: './term-edit.component.html',
  styleUrls: ['./term-edit.component.css']
})
export class TermEditComponent implements OnInit {

  title: string | undefined;
  constructor(
    public dialogRef: MatDialogRef<TermAddComponent>,
    ) { }

  ngOnInit(): void {
  }
  onNoClick(): void {
    this.dialogRef.close();
  }
  onOkClick(): void {
    this.dialogRef.close();
  }

}
