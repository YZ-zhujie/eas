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
        path: 'personal',
        loadChildren: () => import('./personal/personal.module').then(m => m.PersonalModule),
        data: {
          title: '个人中心'
        }
      },
      {
        path: 'department',
        loadChildren: () => import('./department/department.module').then(m => m.DepartmentModule),
        data: {
          title: '组织管理'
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
        path: 'authority-role',
        loadChildren: () => import('./authority-role/authority-role.module').then(m => m.AuthorityRoleModule),
        data: {
          title: '角色权限'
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
        path: 'student',
        loadChildren: () => import('./student/student.module').then(m => m.StudentModule),
        data: {
          title: '学生管理'
        }
      },
      {
        path: 'room',
        loadChildren: () => import('./room/room.module').then(m => m.RoomModule),
        data: {
          title: '教室管理'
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
        path: 'post',
        loadChildren: () => import('./post/post.module').then(m => m.PostModule),
        data: {
          title: '岗位管理'
        }
      },
      {
        path: 'college',
        loadChildren: () => import('./college/college.module').then(m => m.CollegeModule),
        data: {
          title: '学院管理'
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
        path: 'user',
        loadChildren: () => import('./user/user.module').then(m => m.UserModule),
        data: {
          title: '用户管理'
        }
      },
      {
        path: 'schedule',
        loadChildren: () => import('./schedule/schedule.module').then(m => m.ScheduleModule),
        data: {
          title: '排课管理'
        }
      },
      {
        path: 'tag',
        loadChildren: () => import('./tag/tag.module').then(m => m.TagModule),
        data: {
          title: '标签管理'
        }
      },
      {
        path: 'data-item',
        loadChildren: () => import('./data-item/data-item.module').then(m => m.DataItemModule),
        data: {
          title: '数据项管理'
        }
      },
      {
        path: 'data-set',
        loadChildren: () => import('./data-set/data-set.module').then(m => m.DataSetModule),
        data: {
          title: '数据集管理'
        }
      },
      {
        path: 'semester',
        loadChildren: () => import('./semester/semester.module').then(m => m.SemesterModule),
        data: {
          title: '学期管理'
        }
      },
      {
        path: 'grade',
        loadChildren: () => import('./grade/grade.module').then(m => m.GradeModule)
      }
    ]
  },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
