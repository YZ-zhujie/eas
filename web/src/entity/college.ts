import {Department} from './department';

/**
 * 学院实体，
 * @param department 部门
 */
export interface College {
  id: number;
  name: string;
  department: Department;
}
