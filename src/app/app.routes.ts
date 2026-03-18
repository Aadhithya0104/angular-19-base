import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { AppRoutes } from './enums/app-routes';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { isUserAuthenticated, isUserLoggedOut } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: "",
    pathMatch: 'full',
    redirectTo: "login"
  },
  {
    path: 'login',
    component: LoginComponent,
    // canActivate: [isUserLoggedOut]
  },
  {
    path: 'register',
    component: RegisterComponent,
    // canActivate: [isUserLoggedOut]
  },
  {
    path: 'admin/dashboard',
    loadComponent: () =>
      import('./features/admin/admin-dashboard.component')
        .then((m) => m.AdminDashboardComponent),
  },
  {
    path: '',
    component: LayoutComponent,
    // canActivate: [isUserAuthenticated],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component')
            .then((m) => m.DashboardComponent),
      },
      {
        path: 'complaints',
        loadComponent: () =>
          import('./features/complaints/complaints.component')
            .then((m) => m.ComplaintsComponent),
      },
      {
        path: 'complaint/:id',
        loadComponent: () =>
          import('./features/complaint-detail/complaint-detail.component')
            .then((m) => m.ComplaintDetailComponent),
      },
      {
        path: "report",
        loadComponent: () =>
          import("./features/report/report.component")
            .then((m)=> m.ReportComponent)
      },
      {
        path: "form",
        loadComponent: () =>
          import("./features/form-components/form-components.component")
            .then((m)=> m.FormComponentsComponent)
      },
      {
        path: "grid",
        loadComponent: () =>
          import("./features/grid/grid.component")
            .then((m)=> m.GridComponent)
      },
      {
        path: "user",
        loadComponent: () =>
          import("./features/user/user.component")
            .then((m)=> m.UserComponent)
      },
      {
        path: "users",
        loadComponent: () =>
          import("./features/users/users.component")
            .then((m)=> m.UsersComponent)
      },
    ],
  },
  {
    path: 'error',
    component: NotFoundComponent,
  },
  {
    path: '**',
    pathMatch: 'full',
    redirectTo: AppRoutes.NotFound,
  },
];
