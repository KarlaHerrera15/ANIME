import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginAdminComponent } from './login-admin/login-admin.component';
import { AdminPanelComponent } from './admin-panel/admin-panel.component';
import { Episodio1Component } from './episodio-1/episodio-1.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },          // Página principal
  { path: 'login-admin', component: LoginAdminComponent },
  { path: 'admin', component: AdminPanelComponent },
  { path: 'episodio/1', component: Episodio1Component }
];
