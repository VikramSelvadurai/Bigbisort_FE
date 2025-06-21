import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
   private baseUrl = environment.apiBaseUrl;

   
  login(email: string): void {
    let role = 'buyer'; // default

    if (email === 'admin@example.com') {
      role = 'admin';
    } else if (email === 'seller@example.com') {
      role = 'seller';
    }

    localStorage.setItem('role', role);
    localStorage.setItem('token', 'dummy-token');
  }

  getRole(): string {
    return localStorage.getItem('role') || '';
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.clear();
  }
}
