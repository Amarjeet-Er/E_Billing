import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LoginResponse, RegisterResponse } from '../interfaces/auth.interface';
import { ShareService } from './share-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly TOKEN_KEY = 'auth_token';
  private baseUrl = '';

  constructor(private http: HttpClient, private _shareService: ShareService) {
    this._shareService.base_url.subscribe(
      (res: string) => {
        this.baseUrl = res;
      }
    )
  }

  async register(payload: { email: string; password: string }): Promise<RegisterResponse> {
    const response = await firstValueFrom(
      this.http.post<RegisterResponse>(`${this.baseUrl}register`, payload)
    );
    return response;
  }

  async login(payload: { email: string; password: string }): Promise<LoginResponse> {
    const response = await firstValueFrom(
      this.http.post<LoginResponse>(`${this.baseUrl}login`, payload)
    );
    this.setToken(response.data.token);
    return response;
  }

  setToken(token: string): void {
    sessionStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    sessionStorage.removeItem(this.TOKEN_KEY);
  }
}
