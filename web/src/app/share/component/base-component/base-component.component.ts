import {Injectable, OnDestroy} from '@angular/core';
import { Subject } from "rxjs";

@Injectable()
export abstract class BaseComponentComponent implements OnDestroy {

  readonly ngOnDestroy$ = new Subject<void>();

  ngOnDestroy(): void {
    this.ngOnDestroy$.next();
    this.ngOnDestroy$.complete();
  }
}
