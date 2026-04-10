import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ParkingListComponent } from './components/parking-list/parking-list.component';
import { ParkingDetailsComponent } from './components/parking-details/parking-details.component';
import { ParkingFormComponent } from './components/parking-form/parking-form.component';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'parking', component: ParkingListComponent },
  { path: 'parking/:id', component: ParkingDetailsComponent },
  { path: 'add', component: ParkingFormComponent },
  { path: 'edit/:id', component: ParkingFormComponent },
  { path: 'login', component: LoginComponent }
];