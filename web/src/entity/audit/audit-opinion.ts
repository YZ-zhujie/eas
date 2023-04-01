import {AuditResult} from './audit-result';
import {User} from '../user';
import {Apply} from '../apply';

export interface AuditOpinion {
  id: number;
  opinion: string;
  time: number;
  result: AuditResult;
  user: User;
  apply: Apply;
}
