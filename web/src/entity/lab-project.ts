import {LabCourse} from './lab-course';

/**
 * 实验项目实体
 */
export interface LabProject {
  id: number;
  name: string;
  hours: number;
  weights: string;
  labCourse: LabCourse;
  groupPeople: number;
}
