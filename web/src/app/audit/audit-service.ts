import {Injectable} from '@angular/core';
import {User} from '../../entity/user';
import {APPLY_TYPES, ORGANIZATION_POSTS, ORGANIZATIONS, POSTS, USERS} from './mock-audit-data';
import {AuditNode} from '../../entity/audit/audit-node';
import {AuditType} from '../../entity/audit/audit-type';
import {ApplyType} from '../../entity/apply-type';
import {Apply} from '../../entity/apply';
import {ApplyStatus} from '../../entity/audit/apply-status';
import {ApplyNode} from '../../entity/audit/apply-node';
import {AuditStatus} from '../../entity/audit/audit-status';
import {AuditUser} from '../../entity/audit/audit-user';
import {AuditOpinion} from '../../entity/audit/audit-opinion';
import {Post} from '../../entity/audit/post';
import {Organization} from '../../entity/audit/organization';
import {OrganizationPost} from '../../entity/audit/organization-post';
import {AuditResult} from '../../entity/audit/audit-result';
import {RecordNode} from '../../entity/audit/record-node';

@Injectable({
  providedIn: 'root'
})
export class AuditService {
  // 所有用户
  users: User[] = USERS;
  // 所有岗位
  posts: Post[] = POSTS;
  // 所有组织
  organizations: Organization[] = ORGANIZATIONS;
  // 所有组织岗位
  organizationPosts: OrganizationPost[] = ORGANIZATION_POSTS;
  // 当前用户
  currentUser: User = USERS[0];

  applyTypes = APPLY_TYPES;
  // 所有申请
  applys = [] as Apply[];
  applyId = 1; // 下一个申请的id
  applyNodeId = 1; // 下一个申请结点的id
  // 所有申请结点
  applyNodes = [] as ApplyNode[];
  // 所有申请节点和用户之间的关系
  auditUsers: AuditUser[] = [];
  auditUserId = 1;
  // 所有历史审核意见
  auditOpinions: AuditOpinion[] = [];
  auditOpinionId = 1;
  // 记录结点
  recordNodes: RecordNode[] = [];
  recordNodeId = 1;

  // apply 中已包含 name 和 destination 属性
  addApply(apply: Apply, applyType: ApplyType): void {
    apply.id = this.applyId++;
    apply.user = this.currentUser;
    apply.status = ApplyStatus.unSubmit.value;
    apply.applyType = applyType;
    apply.applyNodes = this.getApplyNodesByApplyAndAuditNodes(apply, applyType.auditNodes);
    this.applys.push(apply);
  }

  getUserById(id: number): User | null {
    const users = this.users.filter(user => user.id === id);
    if (users.length > 0) {
      return users[0];
    }
    return null;
  }

  getApplyTypesOfCurrentUser(): ApplyType[] {
    const applyTypes = this.applyTypes.filter(applyType => {
      let auditNode = applyType.auditNodes[0];
      while (auditNode.front !== undefined) {
        // 该节点为第一个结点
        auditNode = auditNode.front;
      }
      if (auditNode.type === AuditType.user.value) {
        // 如果结点对应审核类型为用户
        return auditNode.reference === this.currentUser?.id;
      } else if (auditNode.type === AuditType.organizationPost.value) {
        // 如果结点对应审核类型为组织岗位
        const users = this.getUsersByOrganizationPostId(auditNode.reference);
        return this.isUsersHaveUser(users, this.currentUser);
      } else if (auditNode.type === AuditType.post.value) {
        // 如果结点对应审核类型为岗位
        const post = this.getPostById(auditNode.reference) as Post;
        const users = this.getUsersByPostId(post.id);
        return this.isUsersHaveUser(users, this.currentUser);
      }
      return false;
    });
    return applyTypes;
  }


  private getApplyNodesByApplyAndAuditNodes(apply: Apply, auditNodes: AuditNode[]): ApplyNode[] {
    let weight = 1;
    const applyNodes = [] as ApplyNode[];
    if (auditNodes.length > 0) {
      let auditNode = auditNodes[0];
      while (auditNode.front !== undefined) {
        auditNode = auditNode.front;
      }
      while (auditNode !== undefined) {
        applyNodes.push(this.getApplyNodeByApplyAndAuditNode(apply, auditNode, weight++));
        auditNode = auditNode.next;
      }
    }
    return applyNodes;
  }

  private getApplyNodeByApplyAndAuditNode(apply: Apply, auditNode: AuditNode, weight: number): ApplyNode {
    const applyNode = {} as ApplyNode;
    applyNode.weight = weight;
    applyNode.id = this.applyNodeId++;
    applyNode.apply = apply;
    applyNode.type = auditNode.type;
    applyNode.status = this.getAuditStatusByWeight(weight);
    applyNode.reference = auditNode.reference;
    if (weight === 1) {
      this.repairFirstNode(applyNode, );
    }
    this.applyNodes.push(applyNode);
    this.addRecordNodeByApplyNode(applyNode);
    this.addAuditUsersByApplyNode(applyNode);
    return applyNode;
  }

  getApplysOfCurrentUser(): Apply[] {
    return this.applys.filter(apply => apply.user.id === this.currentUser.id);
  }

  private getAuditStatusByWeight(weight: number): AuditStatus {
    if (weight === 1) {
      return AuditStatus.alreadyAudit.value;
    } else if (weight === 2) {
      return AuditStatus.auditing.value;
    } else {
      return AuditStatus.willAudit.value;
    }
  }

  getAuditUsersOfCurrentUser(): AuditUser[] {
    const auditUsers = [] as AuditUser[];
    this.auditUsers.forEach(auditUser => {
      if (
        this.currentUser.id === auditUser.user.id &&
        auditUser.applyNode.status !== AuditStatus.willAudit.value &&
        auditUser.applyNode.weight !== 1 &&
        auditUser.applyNode.apply.status !== ApplyStatus.unSubmit.value &&
        auditUser.isShow
      ) {
        auditUsers.push(auditUser);
      }
    });
    return auditUsers;
  }

  makeApplyNodes(): void {
    const applyNodes = [] as ApplyNode[];
    this.applys.forEach(apply => {
      apply.applyNodes.forEach(applyNode => {
        applyNodes.push(applyNode);
      });
    });
    this.applyNodes = applyNodes;
  }

  private getAuditUser(applyNode: ApplyNode, user: User): AuditUser {
    return {
      id: this.auditUserId++,
      applyNode,
      user,
      status: AuditStatus.willAudit.value,
      deleted: false,
      isShow: true
    } as AuditUser;
  }

  getAuditUserById(id: number): AuditUser | null {
    const auditUsers = this.auditUsers.filter(auditUser => auditUser.id === id);
    if (auditUsers.length > 0) {
      return auditUsers[0];
    }
    return null;
  }

  auditApply(auditUserId: number, result: boolean, opinion: string, returnNodeWeight = 1): void {
    // 用户状态改变，成为审核完成
    const auditUser = this.getAuditUserById(auditUserId) as AuditUser;
    auditUser.status = AuditStatus.alreadyAudit.value;
    // 添加历史审核意见，申请人的申请结点不添加历史审核意见
    const applyNode = auditUser.applyNode;
    this.addAuditOpinion(opinion, result, auditUser.user, applyNode.apply);
    // 更新已办的申请结点
    this.repairApplyNode(applyNode, result, opinion, auditUser.user);
    this.updateRecordNodeByApplyNode(applyNode);
    // 成功，申请结点修改审核状态,开放下一个审核;
    if (result) {
      this.checkAuditStatusOfApplyNodeByApplyNode(auditUser.applyNode);
    } else {
      this.rejectApplyInNode(applyNode, returnNodeWeight);
    }
    // 删除该节点其他审核人;
    this.updateOtherAuditUserOfApplyNode(applyNode, auditUser);
  }

  private checkAuditStatusOfApplyNodeByApplyNode(applyNode: ApplyNode): void {
    // 修改当前节点审核状态为审核完成
    applyNode.status = AuditStatus.alreadyAudit.value;
    // 如果当前是最后一个申请结点，修改申请状态为审核完成
    const apply = applyNode.apply;
    const applyNodes = apply.applyNodes;
    if (applyNodes[applyNodes.length - 1].weight === applyNode.weight) {
      apply.status = ApplyStatus.alreadyAudit.value;
    } else {
      // 不是最后一个节点，开放下一个节点的权限
      for (let i = 0; i < applyNodes.length; i++) {
        if (applyNodes[i].weight === applyNode.weight) {
          applyNodes[i + 1].status = AuditStatus.auditing.value;
          break;
        }
      }
    }
  }

  private addAuditOpinion(opinion: string, result: boolean, user: User, apply: Apply): void {
    const auditOpinion = {
      id: this.auditOpinionId++,
      time: new Date().getTime(),
      result,
      user,
      apply,
      opinion
    } as AuditOpinion;
    this.auditOpinions.push(auditOpinion);
  }

  private rejectApplyInNode(applyNode: ApplyNode, returnNodeWeight: number): void {
    const applyNodes = applyNode.apply.applyNodes;
    if (returnNodeWeight === 1) {
      applyNode.apply.status = ApplyStatus.unSubmit.value;
      returnNodeWeight++;
    } // 申请状态修改为未提交
    let count = 0; // 记录是否是第一个，第一个要设置为审核中，第一个之后的设置为待审核
    for (let i = 0; i < applyNodes.length; i++) { // 针对申请结点进行更新
      const node = applyNodes[i];
      console.log(i + '', node.weight, returnNodeWeight);
      if (node.weight < returnNodeWeight) { continue; }
      if (node.weight > applyNode.weight) { break; }  // 如果是当前结点之后的结点直接跳过
      count++;
      // 如果是4结点打回给2结点，3结点不只审过的用户显示，其他用户也进行显示
      if (count !== 0 && node.weight !== applyNode.weight) {
        const auditUsers = this.getAuditUsersByApplyNode(node);
        this.updateAuditUsersIsShow(auditUsers, true);
      }
      this.revertAuditUsersByApplyNode(node);    // 针对申请结点的每个 审核用户 设置状态
      if (i !== 0) {
        node.status = count === 1  ? AuditStatus.auditing.value : AuditStatus.willAudit.value;
        node.user = {} as User;
        node.opinion = '';
        node.time = undefined as unknown as number;
        node.result = undefined as unknown as boolean;
      }
    }
  }

  setAuditUserAuditStatus(auditUser: AuditUser, value: AuditStatus): void {
    auditUser.status = value;
  }

  consoleData(): void {
    console.log({
      applyNodes: this.applyNodes,
      applys: this.applys,
      auditUsers: this.auditUsers,
      auditOpinions: this.auditOpinions,
      applyTypes: this.applyTypes,
      users: this.users
    });
  }

  getAuditOpinionsOfCurrentUser(): AuditOpinion[] {
    return this.auditOpinions.filter(auditOpinion => auditOpinion.user.id === this.currentUser.id);
  }

  setApplyStatusById(applyId: number, applyStatus: ApplyStatus): void {
    const apply = this.getApplyById(applyId) as Apply;
    apply.status = applyStatus;
  }

  private getApplyById(applyId: number): Apply | null {
    const applys = this.applys.filter(apply => apply.id === applyId);
    if (applys.length > 0) {
      return applys[0];
    }
    return null;
  }

  submitApplysOfCurrentUser(): void {
    this.applys.forEach(apply => {
      if (apply.user.id === this.currentUser.id && apply.status === ApplyStatus.unSubmit.value) {
        apply.status = ApplyStatus.auditing.value;
      }
    });
  }

  getNodeName(node: AuditNode | ApplyNode): string {
    let name = '';
    // 通过审核结点类型的不同，查找不同的表，获取不同的name
    if (node.type === AuditType.user.value) {
      name = this.getUserById(node.reference)?.name as string;
    } else if (node.type === AuditType.post.value) {
      name = this.getPostById(node.reference)?.name as string;
    } else if (node.type === AuditType.organizationPost.value) {
      const organizationPost = this.getOrganizationPostById(node.reference) as OrganizationPost;
      name = this.getNameByOrganizationPost(organizationPost);
    }
    return name;
  }

  private getPostById(reference: number): Post | null {
    for (const post of this.posts) {
      if (post.id === reference) {
        return post;
      }
    }
    return null;
  }

  private getOrganizationPostById(reference: number): OrganizationPost | null {
    for (const organizationPost of this.organizationPosts) {
      if (organizationPost.id === reference) {
        return organizationPost;
      }
    }
    return null;
  }

  private getNameByOrganizationPost(organizationPost: OrganizationPost): string {
    const organization = this.getOrganizationById(organizationPost.organization.id) as Organization;
    const post = this.getPostById(organizationPost.post.id) as Post;
    return organization.name + '-' + post.name;
  }

  private getOrganizationById(id: number): Organization | null {
    for (const organization of this.organizations) {
      if (organization.id === id) {
        return organization;
      }
    }
    return null;
  }

  private getUsersByOrganizationPostId(reference: number): User[] {
    const users: User[] = [];
    this.users.forEach(user => {
      if (this.isOrganizationPostsHaveById(user.organizationPosts, reference)) {
        users.push(user);
      }
    });
    return users;
  }

  private isOrganizationPostsHaveById(organizationPosts: OrganizationPost[], organizationPostId: number): boolean {
    let status = false;
    organizationPosts.forEach(organizationPost => {
      if (organizationPost.id === organizationPostId) {
        status = true;
      }
    });
    return status;
  }

  private isUsersHaveUser(users: User[], userToBeChecked: User): boolean {
    let status = false;
    users.forEach(user => {
      if (user.id === userToBeChecked.id) {
        status = true;
      }
    });
    return status;
  }

  private getUsersByPostId(postId: number): User[] {
    let users: User[] = [];
    this.organizationPosts.forEach(organizationPost => {
      if (organizationPost.post.id === postId) {
        users = users.concat(this.getUsersByOrganizationPostId(organizationPost.id));
      }
    });
    return users;
  }

  private addAuditUsersByApplyNode(applyNode: ApplyNode): void {
    if (applyNode.type === AuditType.user.value) {
      this.addAuditUserByUserAndApplyNode(this.getUserById(applyNode.reference) as User, applyNode);
    } else if (applyNode.type === AuditType.organizationPost.value) {
      const users = this.getUsersByOrganizationPostId(applyNode.reference);
      this.addAuditUsersByUsersAndApplyNode(users, applyNode);
    } else if (applyNode.type === AuditType.post.value) {
      const users = this.getUsersByPostId(applyNode.reference);
      this.addAuditUsersByUsersAndApplyNode(users, applyNode);
    }
  }

  private addAuditUsersByUsersAndApplyNode(users: User[], applyNode: ApplyNode): void {
    users.forEach(user => {
      this.addAuditUserByUserAndApplyNode(user, applyNode);
    });
  }

  private addAuditUserByUserAndApplyNode(user: User, applyNode: ApplyNode): void {
    this.auditUsers.push(this.getAuditUser(applyNode, user));
  }

  private repairApplyNode(applyNode: ApplyNode, result: boolean, opinion: string, user: User): void {
    applyNode.result = result;
    applyNode.opinion = opinion;
    applyNode.user = user;
    applyNode.time = new Date().getTime();
  }

  private updateOtherAuditUserOfApplyNode(applyNode: ApplyNode, auditUserException: AuditUser): void {
    this.auditUsers.forEach(auditUser => {
      if (auditUser.applyNode.id === applyNode.id && auditUser.id !== auditUserException.id) {
        auditUser.isShow = false;
      }
    });
  }

  private getAuditUsersByApplyNode(applyNode: ApplyNode): AuditUser[] {
    return this.auditUsers.filter(auditUser => {
      return auditUser.applyNode.id === applyNode.id;
    });
  }

  private revertAuditUsersByApplyNode(applyNode: ApplyNode): void {
    const auditUsers = this.getAuditUsersByApplyNode(applyNode);
    auditUsers.forEach(auditUser => {
      if (auditUser) { auditUser.status = AuditStatus.willAudit.value; }
    });
  }

  getApplyNodesBefore(applyNode: ApplyNode): ApplyNode[] {
    const applyNodes = applyNode.apply.applyNodes;
    return applyNodes.filter(AN => AN.weight < applyNode.weight).
    sort((a, b) => a.weight - b.weight);
  }

  private repairFirstNode(applyNode: ApplyNode): void {
    applyNode.user = this.currentUser;
    applyNode.result = AuditResult.agree.value;
    applyNode.time = new Date().getTime();
  }

  private addRecordNodeByApplyNode(applyNode: ApplyNode): void {
    this.recordNodes.push({
      id: this.recordNodeId++,
      time: applyNode.time,
      opinion: applyNode.opinion,
      weight: applyNode.weight,
      result: AuditResult.agree.value,
      user: applyNode.user,
      apply: applyNode.apply
    } as RecordNode);
  }

  private updateRecordNodeByApplyNode(applyNode: ApplyNode): void {
    const recordNode: RecordNode = this.getRecordNodeByApplyNode(applyNode);
    recordNode.user = applyNode.user;
    recordNode.opinion = applyNode.opinion;
    recordNode.result = applyNode.result;
    recordNode.time = applyNode.time;
  }

  private getRecordNodeByApplyNode(applyNode: ApplyNode): RecordNode {
    const recordNodes = this.recordNodes.filter(recordNode =>
      recordNode.apply.id === applyNode.apply.id &&
      recordNode.weight === applyNode.weight);
    if (recordNodes.length > 1) {
      throw new Error();
    }
    return recordNodes[0];
  }

  getRecordNodesOfCurrentUser(): RecordNode[] {
    return this.recordNodes.filter(recordNode => recordNode?.user?.id === this.currentUser.id);
  }

  updateAuditUsersIsShow(auditUsers: AuditUser[], isShow: boolean): void {
    auditUsers.forEach(auditUser => {
      auditUser.isShow = isShow;
    });
  }
}
