import { Component, OnInit, ViewChild} from '@angular/core';
import {CdkPortalOutlet, ComponentPortal} from '@angular/cdk/portal';
import { AddComponent} from '../add/add.component';
import { EditComponent} from '../edit/edit.component';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {
@ViewChild('virtualContainer', { read: CdkPortalOutlet }) virtualPortalOutlet: CdkPortalOutlet | undefined;
private taskDetailComponentPortal: ComponentPortal<any> | undefined;
  constructor() { }

  ngOnInit(): void {
  }
  OpenModel(modelTitle: string): void {
    this.virtualPortalOutlet?.detach();
    console.log('openmodel', this.virtualPortalOutlet);
    if (modelTitle === '新增') {
      this.taskDetailComponentPortal = new ComponentPortal<any>(AddComponent);
    } else {
      this.taskDetailComponentPortal = new ComponentPortal<any>(EditComponent);
    }
    const ref = this.virtualPortalOutlet?.attach(this.taskDetailComponentPortal);
    (ref?.instance).title = modelTitle;
  }

}
