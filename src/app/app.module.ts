import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ErrorPageComponent } from './main/shared/error-page/error-page.component';
import { LoginComponent } from './main/shared/login/login.component';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { RippleModule } from 'primeng/ripple';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { AuthInterceptor } from './shared/interceptors/auth/auth.interceptor';

@NgModule({
     declarations: [
          AppComponent,
          ErrorPageComponent,
          LoginComponent
     ],
     imports: [
          ButtonModule,
          RippleModule,
          InputTextModule,
          PasswordModule,
          CheckboxModule,
          InputGroupAddonModule,
          InputGroupModule,
          TableModule,
          BrowserModule,
          BrowserAnimationsModule,
          HttpClientModule,
          AppRoutingModule,
          FormsModule,
          ReactiveFormsModule
     ],
     providers: [
          { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
     ],
     bootstrap: [AppComponent]
})
export class AppModule { }