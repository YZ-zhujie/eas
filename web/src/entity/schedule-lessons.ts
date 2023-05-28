import {Semester} from './semester';

/**
 * 排课实体
 */
export interface ScheduleLessons {
  id: number;
  name: string;
  semester: Semester;
}

