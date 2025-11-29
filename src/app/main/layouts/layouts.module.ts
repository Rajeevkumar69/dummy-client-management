import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutsRoutingModule } from './layouts-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { LayoutsComponent } from './layouts.component';
import { SidebarComponent } from '../shared/private/sidebar/sidebar.component';
import { HeaderComponent } from '../shared/private/header/header.component';
import { PopupsModule } from '../views/popups/popups.module';
import { SidebarModule } from 'primeng/sidebar';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { AvatarModule } from 'primeng/avatar';
import { StyleClassModule } from 'primeng/styleclass';
import { SkeletonModule } from 'primeng/skeleton';
import { DashboardComponent } from '../views/dashboard/dashboard.component';

@NgModule({
     declarations: [
          LayoutsComponent,
          SidebarComponent,
          HeaderComponent,
          DashboardComponent
     ],
     imports: [
          CommonModule,
          LayoutsRoutingModule,
          FormsModule,
          RouterModule,
          ReactiveFormsModule,
          HttpClientModule,
          PopupsModule,
          SidebarModule,
          ButtonModule,
          RippleModule,
          AvatarModule,
          StyleClassModule,
          SkeletonModule
     ],
     exports: [

     ]
})
export class LayoutsModule { }