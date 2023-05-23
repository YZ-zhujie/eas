import {Role} from './Role';

export interface User {
  /**
   * 用户ID
   */
  id: number;
  /**
   * 用户姓名
   */
  name: string;
  /**
   * 用户名
   */
  username: string;

  /**
   * 密码
   */
  password: string;

  /**
   * 邮箱
   */
  email: string;

  /**
   * 身份
   */
  roles: Array<Role>;
}
