import {Post} from './post';
import {Organization} from './organization';
import {User} from '../user';

export interface OrganizationPost {
  id: number;
  organization: Organization;
  post: Post;
  builtIn: boolean;
  users: User[];
}
