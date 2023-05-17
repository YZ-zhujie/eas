import { Component, OnInit } from '@angular/core';
import {Route, Router} from '@angular/router';

@Component({
  selector: 'app-software-hardware-teacher-schedule-add',
  templateUrl: './software-hardware-add.component.html',
  styleUrls: ['./software-hardware-add.component.css']
})
export class SoftwareHardwareAddComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
    console.log('ngoninit is called');
  }

  back(): void {
    this.router.navigateByUrl('/software-hardware').then();
  }

}
