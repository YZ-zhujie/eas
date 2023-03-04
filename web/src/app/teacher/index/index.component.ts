import { CdkPortalOutlet, ComponentPortal } from '@angular/cdk/portal';
import {Component, OnInit, ViewChild} from '@angular/core';
import {AddComponent} from '../add/add.component';
import {EditComponent} from '../edit/edit.component';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {
  @ViewChild('virtualContainer', { read: CdkPortalOutlet })
  virtualPortalOutlet?: CdkPortalOutlet;

  constructor(
  ) { }

  ngOnInit(): void {
  }
  openAddTask(): void {
    this.detachTask();
    const addCompoentPortal = new ComponentPortal<AddComponent>(AddComponent);
    const ref = this.virtualPortalOutlet?.attach(addCompoentPortal);
    // 此处同样可以 通过ref.instance传递task参数
    (ref?.instance as AddComponent).closeTask = () => {
      this.detachTask();
    };
  }

  detachTask(): void {
    this.virtualPortalOutlet?.detach();
  }

  openEditTask(teacherId: number): void {
    this.detachTask();
    const editCompoentPortal = new ComponentPortal<EditComponent>(EditComponent);
    const ref = this.virtualPortalOutlet?.attach(editCompoentPortal);
    // 此处同样可以 通过ref.instance传递task参数
    (ref?.instance as EditComponent).closeTask = () => {
      this.detachTask();
    };
    (ref?.instance as EditComponent).teacherId = teacherId;
  }
}
