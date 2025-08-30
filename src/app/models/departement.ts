import { User } from './user';

export class Departement {
  id! : number;
  name! : string;
  managerId?: number | null;
  manager?: User | null;
  employees?: User[] | null;
}
