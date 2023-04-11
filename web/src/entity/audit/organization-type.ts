/*部门类型*/
import {StatusEnum} from '../enum/statusEnum';

export type OrganizationType = 0 | 1 | 2 | 3;
export const OrganizationType = {
  clazz: {
    value: 0 as OrganizationType,
    description: '班级'
  } as StatusEnum<OrganizationType>,
  grade: {
    value: 1 as OrganizationType,
    description: '年级'
  } as StatusEnum<OrganizationType>,
  department: {
    value: 2 as OrganizationType,
    description: '系'
  } as StatusEnum<OrganizationType>,
  college: {
    value: 3 as OrganizationType,
    description: '学院'
  } as StatusEnum<OrganizationType>,
};

