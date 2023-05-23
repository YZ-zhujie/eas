import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostAddComponent } from './post-add/post-add.component';
import { PostEditComponent } from './post-edit/post-edit.component';
import { PostIndexComponent } from './post-index/post-index.component';
import { PostRoutingModule } from './post-routing.module';
import { DateModule} from '../../common/data/date.module';
import { PortalModule } from '@angular/cdk/portal';
import {ShareModule} from '../share/share.module';
import {YzPageModule, YzSizeModule} from '@yunzhi/ng-common';


/**
 * 岗位模块
 */
@NgModule({
  declarations: [PostAddComponent, PostEditComponent, PostIndexComponent],
  imports: [
    CommonModule,
    PostRoutingModule,
    DateModule,
    PortalModule,
    ShareModule,
    YzSizeModule,
    YzPageModule
  ]
})
export class PostModule { }
