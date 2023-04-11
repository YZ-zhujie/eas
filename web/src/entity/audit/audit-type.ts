/*审核类型*/
import {StatusEnum} from '../enum/statusEnum';

export type AuditType = 0 | 1 | 2;
export const AuditType = {
  user: {
    value: 0 as AuditType,
    description: '用户'
  } as StatusEnum<AuditType>,
  post: {
    value: 1 as AuditType,
    description: '岗位'
  } as StatusEnum<AuditType>,
  organizationPost: {
    value: 2 as AuditType,
    description: '组织岗位'
  } as StatusEnum<AuditType>,
};

