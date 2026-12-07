import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { AuthService } from '../../core/auth.service';
import { errorMessage } from '../../core/error.util';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private fb = inject(NonNullableFormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // demo account of dummyjson.com (prefilled so you can just press Login)
  form = this.fb.group({
    username: ['emilys', [Validators.required]],
    password: ['emilyspass', [Validators.required, Validators.minLength(4)]],
  });

  loading = signal(false);
  error = signal('');
  hide = signal(true);

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { username, password } = this.form.getRawValue();
    this.loading.set(true);
    this.error.set('');

    this.auth.login(username, password).subscribe({
      next: () => {
        // go back to the page the guard stopped, else dashboard
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        this.router.navigateByUrl(returnUrl ?? '/dashboard');
      },
      error: (e) => {
        this.error.set(errorMessage(e, 'Login failed.'));
        this.loading.set(false);
      },
    });
  }
}
