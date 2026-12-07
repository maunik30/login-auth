import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

import { PRODUCTS_API } from './api.config';

export interface AuthUser {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image?: string;
}

interface LoginResponse extends AuthUser {
  accessToken?: string; // newer dummyjson
  token?: string; // older dummyjson
}

interface Session {
  token: string;
  user: AuthUser;
}

const KEY = 'webs-practice-session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private session = signal<Session | null>(this.read());

  readonly user = computed(() => this.session()?.user ?? null);
  readonly token = computed(() => this.session()?.token ?? null);
  readonly isLoggedIn = computed(() => this.session() !== null);

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${PRODUCTS_API}/auth/login`, { username, password, expiresInMins: 60 })
      .pipe(
        tap((res) => {
          const session: Session = {
            token: res.accessToken ?? res.token ?? '',
            user: {
              id: res.id,
              username: res.username,
              firstName: res.firstName,
              lastName: res.lastName,
              email: res.email,
              image: res.image,
            },
          };
          this.session.set(session);
          this.write(session);
        }),
      );
  }

  /** Protected endpoint: needs the Bearer token, which authInterceptor adds. */
  me(): Observable<AuthUser> {
    return this.http.get<AuthUser>(`${PRODUCTS_API}/auth/me`);
  }

  logout(): void {
    this.session.set(null);
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* storage not available */
    }
    this.router.navigateByUrl('/login');
  }

  private read(): Session | null {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? (JSON.parse(raw) as Session) : null;
    } catch {
      return null;
    }
  }

  private write(session: Session): void {
    try {
      localStorage.setItem(KEY, JSON.stringify(session));
    } catch {
      /* storage not available */
    }
  }
}
