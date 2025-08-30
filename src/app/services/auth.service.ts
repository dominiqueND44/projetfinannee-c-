import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { User, UserRole } from '../models/user';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  role: string;
  email: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
  departementId: number; // ⚡ adapter au backend
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = environment.apiUrl + '/Auth';
  private departementsUrl = environment.apiUrl + '/Departements';

  private userSubject = new BehaviorSubject<User | null>(this.getUser());
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, credentials).pipe(
      tap(res => {
        if (res?.token) {
          localStorage.setItem('token', res.token);
          localStorage.setItem('userRole', res.role);
          localStorage.setItem('userEmail', res.email);
          this.userSubject.next(this.getUser());
        }
      })
    );
  }

  register(user: RegisterRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, user);
  }

  getDepartements(): Observable<any[]> {
    return this.http.get<any[]>(this.departementsUrl);
  }


  getUser(): User | null {
    const role = localStorage.getItem('userRole') as UserRole | null;
    const email = localStorage.getItem('userEmail');
    if (role && email) {
      return { id: 0, fullName: email.split('@')[0], email, passwordHash: '', role } as User;
    }
    return null;
  }

  logout(): void {
    localStorage.clear();
    this.userSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
