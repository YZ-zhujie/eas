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
<<<<<<< Updated upstream
import {DepartmentalPositionApi} from './departmental-position-api';
import {TeacherApi} from './teacher-api';
=======
>>>>>>> Stashed changes
import {AccessRecordsApi} from './access-records-api';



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
<<<<<<< Updated upstream
        DepartmentalPositionApi,
        TeacherApi,
=======
>>>>>>> Stashed changes
        AccessRecordsApi
      ])
    }]
})
export class ApiDemoModule {
}
