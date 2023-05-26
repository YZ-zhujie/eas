import {User} from './user';
import {DepartmentalPosition} from './departmental-position';
/**
 * 用户部门岗位
 */
export interface UserDepartPost {
  id: number;
  departmentalPosition: DepartmentalPosition;
  user: User;
}
