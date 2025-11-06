import { Routes } from '@angular/router';
import { RegisterComponent } from './components/register/register.component';
import { NotificationsComponent } from './components/notifications/notifications.component';

export const routes: Routes = [
  { path: '', component: RegisterComponent },
  { path: 'notifications', component: NotificationsComponent }
];
