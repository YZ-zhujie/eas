import {Grade} from './grade';
import {Major} from './major';
import {Department} from './department';

/**
 * 班级实体
 */
export interface Clazz {
  id: number;
  people: number;
  name: string;
  grade: Grade;
  major: Major;
  department: Department;
}
