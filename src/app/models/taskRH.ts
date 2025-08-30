import { User } from './user';

export class TaskRH {
  id!: number;
  title!: string;
  description?: string | null;
  dateLimite!: string; // date en ISO string
  status!: 'EN_COURS' | 'TERMINE';

  employeeId!: number;
  employee?: User | null;

  departementId?: number | null; // nullable comme en C#
  departement?: { id: number; name: string } | null; // objet complet du département
}
