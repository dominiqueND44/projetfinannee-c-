import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TaskRH } from '../models/taskRH';

@Injectable({
  providedIn: 'root'
})
export class TaskRHService {
  private apiUrl = 'https://localhost:7014/api/TaskRHs';

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  // Récupérer toutes les tâches de l'utilisateur (employé ou manager)
  getTasks(): Observable<TaskRH[]> {
    return this.http.get<TaskRH[]>(this.apiUrl, { headers: this.getAuthHeaders() });
  }

  // Récupérer une tâche par id
  getTaskById(id: number): Observable<TaskRH> {
    return this.http.get<TaskRH>(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() });
  }

  // Créer une tâche (manager seulement)
  createTask(task: TaskRH): Observable<TaskRH> {
    return this.http.post<TaskRH>(this.apiUrl, task, { headers: this.getAuthHeaders() });
  }

  // Mettre à jour une tâche
  updateTask(task: TaskRH): Observable<TaskRH> {
    return this.http.put<TaskRH>(`${this.apiUrl}/${task.id}`, task, { headers: this.getAuthHeaders() });
  }

  // Supprimer une tâche (manager seulement)
  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() });
  }
}
