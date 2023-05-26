import {User} from './user';

/**
 * 访问记录实体
 * @param id 自己的id
 * @param ipAddress IP地址
 * @param accessRoleId 访问用户id，是一个实体
 * url,网址。 method，请求方式
 */
export interface AccessRecords {
  id: number;
  ipAddress: string;
  user: User;
  url: string;
  date: number;
  method: string;
}
