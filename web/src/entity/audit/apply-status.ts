/*审核类型*/
import {StatusEnum} from '../enum/statusEnum';

export type ApplyStatus = 0 | 1 | 2;
export const ApplyStatus = {
  unSubmit: {
    value: 0 as ApplyStatus,
    description: '未提交'
  } as StatusEnum<ApplyStatus>,
  auditing: {
    value: 1 as ApplyStatus,
    description: '审核中'
  } as StatusEnum<ApplyStatus>,
  alreadyAudit: {
    value: 2 as ApplyStatus,
    description: '审核完成'
  } as StatusEnum<ApplyStatus>,
};

