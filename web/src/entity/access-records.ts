import {User} from './user';

/**
 * 访问记录实体
 */
export interface AccessRecords {
  id: number;
  ipAddress: string;
  user: User;
  url: string;
  date: number;
  method: string;
}
