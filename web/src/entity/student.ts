import {User} from './user';
import {Clazz} from './clazz';
/**
 * 学生实体
 */
export interface Student {
  id: number;
  sno: string;
  phone: string;
  user: User;
  clazz: Clazz;
}
