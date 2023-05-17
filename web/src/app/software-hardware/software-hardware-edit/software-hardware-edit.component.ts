import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-software-hardware-teacher-schedule-edit',
  templateUrl: './software-hardware-edit.component.html',
  styleUrls: ['./software-hardware-edit.component.css']
})
export class SoftwareHardwareEditComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }


  back(): void {
    this.router.navigateByUrl('/software-hardware').then();
  }

}
