import { Component, OnInit, inject, signal } from '@angular/core';

import { AuthService, AuthUser } from '../../core/auth.service';
import { errorMessage } from '../../core/error.util';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  readonly auth = inject(AuthService);

  me = signal<AuthUser | null>(null);
  error = signal('');

  ngOnInit(): void {
    // protected endpoint: the interceptor adds "Authorization: Bearer <token>" automatically
    this.auth.me().subscribe({
      next: (user) => this.me.set(user),
      error: (e) => this.error.set(errorMessage(e, 'Could not load your profile.')),
    });
  }
}
