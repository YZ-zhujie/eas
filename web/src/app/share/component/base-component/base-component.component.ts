import { Component, OnDestroy } from '@angular/core';
import { Subject } from "rxjs";

@Component({
  selector: 'app-base-component',
  templateUrl: './base-component.component.html',
  styleUrls: ['./base-component.component.css']
})
export class BaseComponentComponent implements OnDestroy {

  readonly ngOnDestroy$ = new Subject<void>();

  ngOnDestroy(): void {
    this.ngOnDestroy$.next();
    this.ngOnDestroy$.complete();
  }
}
