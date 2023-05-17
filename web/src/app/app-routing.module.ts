import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {LayoutComponent} from './part/layout/layout.component';
import {TestItemModule} from './test-item/test-item.module';
const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule),
  },
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule),
        data: {
          title: '首页'
        }
      },
      {
        path: 'term',
        loadChildren: () => import('./term/term.module').then(m => m.TermModule),
        data: {
          title: '学期管理'
        }
      },
      {
        path: 'clazz',
        loadChildren: () => import('./clazz/clazz.module').then(m => m.ClazzModule),
        data: {
          title: '班级管理'
        }
      },
      {
        path: 'teacher',
        loadChildren: () => import('./teacher/teacher.module').then(m => m.TeacherModule),
        data: {
          title: '教师管理'
        },
      },
      {
        path: 'schedule',
        loadChildren: () => import('./schedule/schedule.module').then(m => m.ScheduleModule),
        data: {
          title: '排课管理'
        },
      },
      {
        path: 'organization',
        loadChildren: () => import('./organization/organization.module').then(m => m.OrganizationModule),
        data: {
          title: '组织管理'
        },
      },
      {
        path: 'test-item',
        loadChildren: () => import('./test-item/test-item.module').then(m => m.TestItemModule),
        data: {
          title: '实验项目'
        }
      },
      {
        path: 'test-report',
        loadChildren: () => import('./test-report/test-report.module').then(m => m.TestReportModule),
        data: {
          title: '实验报告'
        }
      },
      {
        path: 'post',
        loadChildren: () => import('./post/post.module').then(m => m.PostModule),
        data: {
          title: '岗位管理'
        }
      },
      {
        path: 'software-hardware',
        loadChildren: () => import('./software-hardware/software-hardware.module').then(m => m.SoftwareHardwareModule),
        data: {
          title: '软硬件管理'
        }
      },
      {
        path: 'test',
        loadChildren: () => import('./test/test.module').then(m => m.TestModule),
        data: {
          title: '测试'
        }
      },
      {
        path: 'test-item',
        loadChildren: () => import('./test-item/test-item.module').then(m => m.TestItemModule),
        data: {
          title: '实验项目'
        }
      },
      {
        path: 'schedule',
        loadChildren: () => import('./schedule/schedule.module').then(m => m.ScheduleModule),
        data: {
          title: '排课管理'
        }
      },
    ]
  },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
