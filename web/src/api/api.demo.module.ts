import {NgModule} from '@angular/core';
import {HTTP_INTERCEPTORS} from '@angular/common/http';
import {MockApiInterceptor} from '@yunzhi/ng-mock-api';
import {UserApi} from './user.api';
import {AuthorityRoleApi} from './authority-role-api';
import {GradeApi} from './grade-api';
import {PostApi} from './post-api';
import {CollegeApi} from './college-api';
import {SoftwareHardwareApi} from './software-hardware-api';
import {DepartmentApi} from './departmentApi';
import {MajorApi} from './major-api';
import {DepartmentalPositionApi} from './departmental-position-api';
import {TeacherApi} from './teacher-api';
import {AccessRecordsApi} from './access-records-api';
import {UserDepartPostApi} from './user-depart-post-api';
import {ClazzApi} from './clazz-api';
import {LabCourseApi} from './lab-course-api';
import {LabProjectApi} from './lab-project-api';
import {StudentApi} from './student-api';
import {SemesterApi} from './semester-api';
import {DictionaryApi} from './dictionary-api';
import {WechatUserApi} from './wechat-user-api';
import {ScheduleLessonsApi} from './schedule-lessons-api';
import {UserRoleApi} from './user-role-api';



/**
 * 用于脱离后台跑demo
 */
@NgModule({
  providers: [
    {
      provide: HTTP_INTERCEPTORS, multi: true, useClass: MockApiInterceptor.forRoot([
        UserApi,
        AuthorityRoleApi,
        GradeApi,
        PostApi,
        DepartmentApi,
        CollegeApi,
        SoftwareHardwareApi,
        MajorApi,
        DepartmentalPositionApi,
        TeacherApi,
        AccessRecordsApi,
        UserDepartPostApi,
        ClazzApi,
        LabCourseApi,
        LabProjectApi,
        StudentApi,
        DictionaryApi,
        WechatUserApi,
        SemesterApi,
        ScheduleLessonsApi,
        UserRoleApi
      ])
    }]
})
export class ApiDemoModule {
}
