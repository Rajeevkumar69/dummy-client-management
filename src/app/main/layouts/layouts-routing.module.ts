import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutsComponent } from './layouts.component';
import { DashboardComponent } from '../views/dashboard/dashboard.component';
import { AuthGuard } from '../../shared/guards/auth.guard';

const routes: Routes = [
     {
          path: '',
          component: LayoutsComponent,
          children: [
               {
                    path: '',
                    component: DashboardComponent,
                    pathMatch: 'full',
                    canActivate: [AuthGuard]
               },
               {
                    path: 'home',
                    component: DashboardComponent,
                    canActivate: [AuthGuard]
               },
               {
                    path: 'dashboard',
                    component: DashboardComponent,
                    canActivate: [AuthGuard]
               },
               
          ]
     }
];

@NgModule({
     imports: [RouterModule.forChild(routes)],
     exports: [RouterModule]
})
export class LayoutsRoutingModule {}