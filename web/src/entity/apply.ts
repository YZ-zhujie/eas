/*
* '申请'表单
* */
import {ApplyType} from './apply-type';
import {FieldRecord} from './field-record';
import {User} from './user';
import {AuditOpinion} from './audit/audit-opinion';
import {ApplyNode} from './audit/apply-node';
import {StatusEnum} from './enum/statusEnum';
import {AuditStatus} from './audit/audit-status';
import {ApplyStatus} from './audit/apply-status';

export interface Apply {
  id: number;
  // 申请用户
  user: User;

  // 申请状态，为便于模拟其他功能暂时使用number
  status: ApplyStatus;

  applyType: ApplyType;

  fieldRecords: FieldRecord<any>[];

  auditOpinions: AuditOpinion[];

  applyNodes: ApplyNode[];

  // 测试开发审核流程使用
  reason: string;
  destination: string;
}
