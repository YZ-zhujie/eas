import {Component, OnInit} from '@angular/core';
import {FormControl} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {CollegeService} from '../../../service/college.service';
import {CollegeStore} from '../store/college.store';
import {College} from '../../../entity/college';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css']
})
export class AddComponent implements OnInit {
  name = new FormControl<String>('');

  constructor(private route: ActivatedRoute,
              private collegeStore: CollegeStore ,
              private router: Router) {
  }

  ngOnInit(): void {
  }

  onSubmit(): void {
    const name = this.name.value;
    this.collegeStore.addCollege({name} as College)
      .subscribe(college => {
        this.router.navigate(['../'], {relativeTo: this.route});
      });
  }
}
