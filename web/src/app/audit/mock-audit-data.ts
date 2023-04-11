import {User} from '../../entity/user';
import {RoleType} from '../../entity/enum/role-type';
import {ApplyType} from '../../entity/apply-type';
import {AuditType} from '../../entity/audit/audit-type';
import {AuditNode} from '../../entity/audit/audit-node';
import {Organization} from '../../entity/audit/organization';
import {OrganizationType} from '../../entity/audit/organization-type';
import {Post} from '../../entity/audit/post';
import {OrganizationPost} from '../../entity/audit/organization-post';


export const ORGANIZATIONS = [
  {id: 1, name: '智能学院', weight: 1, type: OrganizationType.college.value},
  {id: 2, name: '电信学院', weight: 2, type: OrganizationType.college.value},
  {id: 3, name: '计211', weight: 3, type: OrganizationType.clazz.value},
  {id: 4, name: '计212', weight: 4, type: OrganizationType.clazz.value},
] as Organization[];

export const POSTS = [
  {id: 1, name: '学生', weight: 1},
  {id: 2, name: '班长', weight: 2},
  {id: 3, name: '辅导员', weight: 3},
] as Post[];

export const ORGANIZATION_POSTS = [
  {id: 1, organization: ORGANIZATIONS[0], post: POSTS[0]}, // 智能 学生
  {id: 2, organization: ORGANIZATIONS[0], post: POSTS[2]}, // 智能 辅导员

  {id: 3, organization: ORGANIZATIONS[1], post: POSTS[0]}, // 电信 学生
  {id: 4, organization: ORGANIZATIONS[1], post: POSTS[2]}, // 电信 辅导员

  {id: 5, organization: ORGANIZATIONS[2], post: POSTS[0]}, // 计211 学生
  {id: 6, organization: ORGANIZATIONS[2], post: POSTS[1]}, // 计211 班长

  {id: 7, organization: ORGANIZATIONS[3], post: POSTS[0]}, // 计212 学生
  {id: 8, organization: ORGANIZATIONS[3], post: POSTS[1]}, // 计212 班长
] as OrganizationPost[];

export const USERS = [
  {id: 1, name: '张三', username: 'zhangsan', identity: RoleType.student.value,
  organizationPosts: [ORGANIZATION_POSTS[0]]}, // 智能 学生
  {id: 2, name: '李四', username: 'lisi', identity: RoleType.student.value,
    organizationPosts: [ORGANIZATION_POSTS[2]]}, // 电信 学生
  {id: 3, name: '王五', username: 'wangwu', identity: RoleType.student.value,
    organizationPosts: [ORGANIZATION_POSTS[1]]}, // 智能 辅导员
  {id: 4, name: '小明', username: 'xiaoming', identity: RoleType.student.value,
    organizationPosts: [ORGANIZATION_POSTS[0], ORGANIZATION_POSTS[4], ORGANIZATION_POSTS[5]]},
  // 智能 学生； 211 学生； 211 班长
  {id: 5, name: '小刚', username: 'xiaogang', identity: RoleType.student.value,
    organizationPosts: [ORGANIZATION_POSTS[2], ORGANIZATION_POSTS[6], ORGANIZATION_POSTS[7]]},
  // 电信 学生； 212 学生； 212 班长
  {id: 6, name: '大明', username: 'daming', identity: RoleType.student.value,
    organizationPosts: [ORGANIZATION_POSTS[1]]}, // 智能 辅导员
  {id: 7, name: '大刚', username: 'dagang', identity: RoleType.student.value,
    organizationPosts: [ORGANIZATION_POSTS[3]]}, // 电信 辅导员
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

  {id: 12, type: AuditType.post.value, reference: 1},
  {id: 13, type: AuditType.post.value, reference: 2},
  {id: 14, type: AuditType.post.value, reference: 3},

  {id: 15, type: AuditType.user.value, reference: 1},
  {id: 16, type: AuditType.organizationPost.value, reference: 6},
  {id: 17, type: AuditType.post.value, reference: 3},

  {id: 18, type: AuditType.organizationPost.value, reference: 1},
  {id: 19, type: AuditType.organizationPost.value, reference: 6},
  {id: 20, type: AuditType.organizationPost.value, reference: 4},
] as AuditNode[];
auditNodes[0].next = auditNodes[1]; auditNodes[1].front = auditNodes[0];
auditNodes[1].next = auditNodes[2]; auditNodes[2].front = auditNodes[1];

auditNodes[3].next = auditNodes[4]; auditNodes[4].front = auditNodes[3];
auditNodes[4].next = auditNodes[5]; auditNodes[5].front = auditNodes[4];

auditNodes[6].next = auditNodes[7]; auditNodes[7].front = auditNodes[6];
auditNodes[7].next = auditNodes[8]; auditNodes[8].front = auditNodes[7];

auditNodes[9].next = auditNodes[10]; auditNodes[10].front = auditNodes[9];
auditNodes[10].next = auditNodes[11]; auditNodes[11].front = auditNodes[10];

auditNodes[12].next = auditNodes[13]; auditNodes[13].front = auditNodes[12];
auditNodes[13].next = auditNodes[14]; auditNodes[14].front = auditNodes[13];

auditNodes[15].next = auditNodes[16]; auditNodes[16].front = auditNodes[15];
auditNodes[16].next = auditNodes[17]; auditNodes[17].front = auditNodes[16];

auditNodes[18].next = auditNodes[19]; auditNodes[19].front = auditNodes[18];
auditNodes[19].next = auditNodes[20]; auditNodes[20].front = auditNodes[19];

export const APPLY_TYPES = [
  {id: 1, name: '人-人-人', auditNodes: auditNodes.
    filter((auditNode, index) => index <= 2)},
  {id: 2, name: '申请类型2', auditNodes: auditNodes.
    filter((auditNode, index) => index >= 3 && index <= 5)},
  {id: 3, name: '申请类型3', auditNodes: auditNodes.
    filter((auditNode, index) => index >= 6 && index <= 8)},
  {id: 4, name: '申请类型4', auditNodes: auditNodes.
    filter((auditNode, index) => index >= 9 && index <= 11)},
  {id: 5, name: '岗-岗-岗', auditNodes: auditNodes.
    filter((auditNode, index) => index >= 12 && index <= 14)},
  {id: 6, name: '人-组-岗', auditNodes: auditNodes.
    filter((auditNode, index) => index >= 15 && index <= 17)},
  {id: 7, name: '组-组-组', auditNodes: auditNodes.
    filter((auditNode, index) => index >= 18 && index <= 20)}
] as ApplyType[];

