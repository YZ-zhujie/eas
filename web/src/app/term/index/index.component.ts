import {CdkPortalOutlet, ComponentPortal} from '@angular/cdk/portal';
import {Component, ViewChild, OnInit} from '@angular/core';
import {AddComponent} from '../add/add.component';
import {EditComponent} from '../edit/edit.component';
@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {
  @ViewChild('virtualContainer', { read: CdkPortalOutlet }) virtualPortalOutlet: CdkPortalOutlet | undefined;
  private taskDetailComponentPortal: ComponentPortal<any> | undefined;
  constructor() { }
  ngOnInit(): void {}
  OpenModel(modelTitle: string): void {
    this.virtualPortalOutlet?.detach();
    console.log('openmodel', this.virtualPortalOutlet);
    if (modelTitle === '新增') {
      this.taskDetailComponentPortal = new ComponentPortal(AddComponent);
    } else {
      this.taskDetailComponentPortal = new ComponentPortal(EditComponent);
    }
    const ref = this.virtualPortalOutlet?.attach(this.taskDetailComponentPortal);
    // 向组件传递参数
    (ref?.instance).title = modelTitle;
  }

}
