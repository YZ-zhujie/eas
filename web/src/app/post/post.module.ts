import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostComponent } from './post.component';
import { AddComponent } from './add/add.component';
import { EditComponent } from './edit/edit.component';
import { IndexComponent } from './index/index.component';
import { PostRoutingModule } from './post-routing.module';
import { DateModule} from '../../common/data/date.module';
import { PortalModule } from '@angular/cdk/portal';


/**
 * 岗位模块
 */
@NgModule({
  declarations: [PostComponent, AddComponent, EditComponent, IndexComponent],
  imports: [
    CommonModule,
    PostRoutingModule,
    DateModule,
    PortalModule
  ]
})
export class PostModule { }
