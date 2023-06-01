import {Component, OnInit} from '@angular/core';
import {UntypedFormControl, UntypedFormGroup} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {CommonService} from '../../../service/common.service';

@Component({
  selector: 'app-clazz-edit',
  templateUrl: './clazz-edit.component.html',
  styleUrls: ['./clazz-edit.component.css']
})
export class ClazzEditComponent implements OnInit {
  formGroup = new UntypedFormGroup({
    name: new UntypedFormControl(''),
    age: new UntypedFormControl(''),
    number: new UntypedFormControl(''),
  });


  constructor(private route: ActivatedRoute,
              private router: Router,
              private commonService: CommonService) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      console.log(params);
    });
  }

  onSubmit(formGroup: any): void {
    console.log('formGroup', formGroup.value);
  }

  onOk(): void {
    this.router.navigate(['../../'], {relativeTo: this.route});
  }
}
