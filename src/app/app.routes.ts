import { Routes } from '@angular/router';
import { LoginComponent } from './layout/auth-layout/login/login/login.component';
import { TodoListComponent } from './features/dashboard/components/todolist/todolist.component';
import { AuthGuard } from './core/guards/AuthGuard';


export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'todos',
    component: TodoListComponent,
    canActivate: [AuthGuard],
  },
  { path: '**', redirectTo: '/login' },
];
