import {User} from './user';
/**
 * 微信用户实体
 */
export interface WechatUser {
  id: number;
  openId: string;
  app_id: string;
  user: User;
}
