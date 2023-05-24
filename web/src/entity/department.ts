/**
 * 组织（部门）实体
 */
export interface Department {
  id: number;
  name: string;
  weight: number;
  parent: Department;
  type: 'clazz' | 'grade' | 'major' | 'school';
}
