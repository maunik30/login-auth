# Project 5: Login and auth

Angular 19 or newer. Login form, session in localStorage, route guard, HTTP interceptor adding the Bearer token, protected dashboard.
API: DummyJSON `/auth/login` and `/auth/me`. Demo account is `emilys` / `emilyspass` (already filled in).

## Run (clone and go)

Needs Node.js 20 or 22 (18.19.1 or newer also works).

```bash
npm install
npm start        # open http://localhost:4200
```

This folder is a complete Angular project (login-auth). `node_modules` is not included, `npm install` creates it.
Upload the extracted folder to GitHub as it is. `.gitignore` already skips `node_modules`, `dist` and `.angular`.
If `npm install` ever fails, make a fresh project with `ng new login-auth --style=css --ssr=false --routing=false`, then copy this `src` folder over the generated one (keep the generated `index.html`).

## Files
- `core/auth.service.ts`: login, logout, me, session signal
- `core/auth.interceptor.ts`: adds `Authorization: Bearer <token>`
- `core/auth.guard.ts`: blocks `/dashboard` when logged out
- `features/auth/login.component.*` and `dashboard.component.*`
- `app.config.ts`: registers the interceptor

## Hindi me samjho
- `session` signal: token + user. `isLoggedIn = computed(() => session() !== null)`.
- `login()` me `tap(res => ...)`: response aane par session set aur localStorage me save.
- `HttpInterceptorFn`: har request ke beech me. `req.clone({ setHeaders })`: request immutable hai, isliye copy me header lagate hain.
- `provideHttpClient(withInterceptors([authInterceptor]))`: ye likhna zaroori, warna interceptor chalega hi nahi.
- `CanActivateFn`: `true` = jao. `router.createUrlTree(['/login'], { queryParams: { returnUrl } })` = login par bhejo, wapas aane ka path yaad rakho.
- Login ke baad `router.navigateByUrl(returnUrl ?? '/dashboard')`.
- Password show/hide: `hide` signal, `[type]="hide() ? 'password' : 'text'"`.
- Error: 400 par API ka `message` dikhta hai (`errorMessage` helper).
- Variation: role-based guard chahiye to guard me `auth.user()?.role` check karo.

## Practice
Next: register form with password match validator, 401 par auto logout, remember me.
