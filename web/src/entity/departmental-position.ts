import {Department} from './department';
import {Post} from './post';
/**
 * 部门岗位实体
 */
export interface DepartmentalPosition {
  id: number;
  department: Department;
  post: Post;
  system: boolean;
}
