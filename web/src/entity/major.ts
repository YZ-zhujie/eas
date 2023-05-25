import {College} from './college';
import {Department} from './department';

/**
 * 系(专业)实体
 */
export interface Major {
  id: number;
  name: string;
  college: College;
  department: Department;
}
