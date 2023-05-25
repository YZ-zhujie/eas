import {User} from './user';

export interface Teacher extends User{
  id: number;
  name: string;
  jobNumber: string;
  user: User;
}
