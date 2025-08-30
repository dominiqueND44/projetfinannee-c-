import { Departement } from './departement';
import { TaskRH } from './taskRH';

export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  EMPLOYE = 'EMPLOYE'
}

export class User {
  id! : number;
  fullName! : string;
  email! : string;
  passwordHash! : string;
  role! : UserRole;

  departementId?: number | null;
  departement?: Departement | null;

  tasks?: TaskRH[] | null;
}
