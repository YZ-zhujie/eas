import {Teacher} from './Teacher';
/**
 * 实验课程实体
 */
export interface LabCourse {
  id: number;
  name: string;
  teacher: Teacher;
}
