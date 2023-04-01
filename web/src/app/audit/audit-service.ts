import {Injectable, ModuleWithProviders} from '@angular/core';
import {User} from '../../entity/user';
import {APPLY_TYPES, USERS} from './mock-audit-data';
import {AuditNode} from '../../entity/audit/audit-node';
import {AuditType} from '../../entity/audit/audit-type';
import {ApplyType} from '../../entity/apply-type';
import {Apply} from '../../entity/apply';
import {ApplyStatus} from '../../entity/audit/apply-status';
import {ApplyNode} from '../../entity/audit/apply-node';
import {AuditStatus} from '../../entity/audit/audit-status';
import {AuditUser} from '../../entity/audit/audit-user';
import {AuditOpinion} from '../../entity/audit/audit-opinion';

@Injectable({
  providedIn: 'root'
})
export class AuditService {
  // 所有用户
  users: User[] = USERS;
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
        auditNode = auditNode.front;
      }
      return auditNode.reference === this.currentUser?.id;
    });
    console.log('getApplyTypesOfCurrentUser', applyTypes);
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
    applyNode.type = AuditType.user.value;
    applyNode.status = this.getAuditStatusByWeight(weight);
    applyNode.reference = auditNode.reference;
    this.applyNodes.push(applyNode);
    this.auditUsers.push(this.getAuditUser(applyNode, auditNode.reference));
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
        auditUser.applyNode.apply.status !== ApplyStatus.unSubmit.value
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

  private getAuditUser(applyNode: ApplyNode, reference: number): AuditUser {
    return {
      id: this.auditUserId++,
      applyNode,
      user: this.getUserById(reference),
      status: AuditStatus.willAudit.value
    } as AuditUser;
  }

  getAuditUserById(id: number): AuditUser | null {
    const auditUsers = this.auditUsers.filter(auditUser => auditUser.id === id);
    if (auditUsers.length > 0) {
      return auditUsers[0];
    }
    return null;
  }

  auditApply(auditUserId: number, result: boolean, opinion: string): void {
    // 用户状态改变，成为审核完成
    const auditUser = this.getAuditUserById(auditUserId) as AuditUser;
    auditUser.status = AuditStatus.alreadyAudit.value;
    // 添加历史审核意见，申请人的申请结点不添加历史审核意见
    const applyNode = auditUser.applyNode;
    this.addAuditOpinion(opinion, result, auditUser.user, applyNode.apply);
    // 成功，申请结点修改审核状态,开放下一个审核;补充审核意见，审核时间，审核结果；
    if (result) {
      this.checkAuditStatusOfApplyNodeByApplyNode(auditUser.applyNode);
      applyNode.result = result;
      applyNode.opinion = opinion;
      applyNode.user = auditUser.user;
    } else {
      this.rejectApplyInNode(applyNode);
    }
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

  private rejectApplyInNode(applyNode: ApplyNode): void {
    const applyNodes = applyNode.apply.applyNodes;
    applyNode.apply.status = ApplyStatus.unSubmit.value;
    for (let i = 0; i < applyNodes.length; i++) {
      const node = applyNodes[i];
      if (node.weight > applyNode.weight) { break; }
      const auditUser = this.getAuditUserByApplyNodeIdAndUserId(applyNode.id, applyNode.reference);
      if (auditUser) { auditUser.status = AuditStatus.willAudit.value; }
      if (i !== 0) {
        node.status = i === 1 ? AuditStatus.auditing.value : AuditStatus.willAudit.value;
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

  private getAuditUserByApplyNodeIdAndUserId(applyNodeId: number, reference: number): AuditUser | null {
    for (const auditUser of this.auditUsers) {
      if (auditUser.applyNode.id === applyNodeId && auditUser.user.id === reference) {
        return auditUser;
      }
    }
    return null;
  }
}
