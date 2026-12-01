import { User } from './common';

export type Comment = {
  id: string;
  date: string;
  user: User;
  comment: string;
  rating: number;
}
