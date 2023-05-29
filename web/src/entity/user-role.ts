import {User} from './user';
import {Role} from './Role';

/**
 * 用户角色原型
 */
export interface UserRole {
  user: User;
  role: Role;
}
