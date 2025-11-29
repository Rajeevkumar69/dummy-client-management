import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ErrorPageComponent } from './main/shared/error-page/error-page.component';
import { LoginComponent } from './main/shared/login/login.component';

const routes: Routes = [
     {
          path: 'login',
          component: LoginComponent
     },
     {
          path: '',
          loadChildren: () => import('./main/layouts/layouts.module').then((m => m.LayoutsModule))
     },
     { path: '**', component: ErrorPageComponent }
];

@NgModule({
     imports: [RouterModule.forRoot(routes)],
     exports: [RouterModule]
})
export class AppRoutingModule { }
