/*审核类型*/
import {StatusEnum} from '../enum/statusEnum';

export type AuditStatus = 0 | 1 | 2;
export const AuditStatus = {
  willAudit: {
    value: 0 as AuditStatus,
    description: '未审核'
  } as StatusEnum<AuditStatus>,
  auditing: {
    value: 1 as AuditStatus,
    description: '审核中'
  } as StatusEnum<AuditStatus>,
  alreadyAudit: {
    value: 2 as AuditStatus,
    description: '审核完成'
  } as StatusEnum<AuditStatus>,
};

