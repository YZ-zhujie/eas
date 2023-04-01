import {User} from '../../entity/user';
import {RoleType} from '../../entity/enum/role-type';
import {ApplyType} from '../../entity/apply-type';
import {AuditType} from '../../entity/audit/audit-type';
import {AuditNode} from '../../entity/audit/audit-node';

export const USERS = [
  {id: 1, name: '张三', username: 'username', identity: RoleType.student.value},
  {id: 2, name: '李四', username: 'lisi', identity: RoleType.student.value},
  {id: 3, name: '王五', username: 'wangwu', identity: RoleType.student.value},
  {id: 4, name: '小明', username: 'xiaoming', identity: RoleType.student.value},
  {id: 5, name: '小刚', username: 'xiaogang', identity: RoleType.student.value},
  {id: 6, name: '大明', username: 'daming', identity: RoleType.student.value},
  {id: 7, name: '大刚', username: 'dagang', identity: RoleType.student.value},
] as User[];

const auditNodes = [
  {id: 0, type: AuditType.user.value, reference: 1},
  {id: 1, type: AuditType.user.value, reference: 4},
  {id: 2, type: AuditType.user.value, reference: 6},

  {id: 3, type: AuditType.user.value, reference: 2},
  {id: 4, type: AuditType.user.value, reference: 5},
  {id: 5, type: AuditType.user.value, reference: 7},

  {id: 6, type: AuditType.user.value, reference: 3},
  {id: 7, type: AuditType.user.value, reference: 4},
  {id: 8, type: AuditType.user.value, reference: 7},

  {id: 9, type: AuditType.user.value, reference: 1},
  {id: 10, type: AuditType.user.value, reference: 2},
  {id: 11, type: AuditType.user.value, reference: 3},
] as AuditNode[];
auditNodes[0].next = auditNodes[1]; auditNodes[1].front = auditNodes[0];
auditNodes[1].next = auditNodes[2]; auditNodes[2].front = auditNodes[1];

auditNodes[3].next = auditNodes[4]; auditNodes[4].front = auditNodes[3];
auditNodes[4].next = auditNodes[5]; auditNodes[5].front = auditNodes[4];

auditNodes[6].next = auditNodes[7]; auditNodes[7].front = auditNodes[6];
auditNodes[7].next = auditNodes[8]; auditNodes[8].front = auditNodes[7];

auditNodes[9].next = auditNodes[10]; auditNodes[10].front = auditNodes[9];
auditNodes[10].next = auditNodes[11]; auditNodes[11].front = auditNodes[10];

export const APPLY_TYPES = [
  {id: 1, name: '申请类型1', auditNodes: auditNodes.
    filter((auditNode, index) => index <= 2)},
  {id: 2, name: '申请类型2', auditNodes: auditNodes.
    filter((auditNode, index) => index >= 3 && index <= 5)},
  {id: 3, name: '申请类型3', auditNodes: auditNodes.
    filter((auditNode, index) => index >= 6 && index <= 8)},
  {id: 4, name: '申请类型4', auditNodes: auditNodes.
    filter((auditNode, index) => index >= 9 && index <= 11)}
] as ApplyType[];

