import { Component, OnInit } from '@angular/core';
import {Route, Router} from '@angular/router';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
    console.log('ngoninit is called');
  }

  back(): void {
    this.router.navigateByUrl('/software-hardware').then();
  }

}
