import {Department} from './department';

/**
 * 学院实体，
 * @param department 部门id 暂时定义的any类型，后面要改成部门实体类型
 */
export interface College {
  name: string;
  department: Department;
}
