import {User} from './user';

export interface WechatUser {
  id: number;
  openId: string;
  app_id: string;
  user: User;
}
