import {AuditResult} from './audit-result';
import {User} from '../user';
import {Apply} from '../apply';

/**
 * 记录结点，记录对应申请审批过程中相关节点最近一次处理
 */
export interface RecordNode {
  id: number;
  opinion: string;
  time: number;
  weight: number;
  result: AuditResult;
  user: User;
  apply: Apply;
}
