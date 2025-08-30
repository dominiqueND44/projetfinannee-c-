import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { User } from '../models/user';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ManagerService {
  private apiUrl = 'https://localhost:7014/api/Users'; 

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token'); // ou sessionStorage selon ton app
    console.log('Token envoyé:', token);

    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    
  }

  getEmployeesByManager(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/by-manager`, {
      headers: this.getAuthHeaders()
    });
  }

  getEmployeeById(employeeId: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/by-manager/${employeeId}`, {
      headers: this.getAuthHeaders()
    });
  }

  deleteEmploye(employeeId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${employeeId}`, {
      headers: this.getAuthHeaders()
    });
  }
  

 createEmployeeByManager(payload: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/add-by-manager`, payload,
     { headers : this.getAuthHeaders() });
     
  }

  
}
