import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import * as CryptoJS from 'crypto-js';
import { dummyUserAuth } from '../constants/dummy-user.constant';
import { AUTH_FLAGS } from '../enums/auth-flag.enum';

@Injectable({
     providedIn: 'root'
})
export class AuthService {
     private readonly LS_KEY = 'USER_AUTH_STATE';
     private readonly SEC_KEY = 'GROOT@AUTH_2025';

     constructor(private router: Router) { }

     public login(email: string, password: string): boolean {
          if (email === dummyUserAuth.userName && password === dummyUserAuth.password) {
               this.set(this.LS_KEY, JSON.stringify({
                    status: AUTH_FLAGS.LOGGED_IN,
                    user: dummyUserAuth
               }));
               return true;
          }
          return false;
     }

     public logout(): void {
          this.set(this.LS_KEY, JSON.stringify({ status: AUTH_FLAGS.LOGGED_OUT }));
          this.router.navigate(['/login']);
     }

     public isLoggedIn(): boolean {
          const data = this.get(this.LS_KEY);
          if (!data) return false;
          try {
               const parsed = JSON.parse(data);
               return parsed?.status === AUTH_FLAGS.LOGGED_IN;
          } catch {
               return false;
          }
     }

     public clearAuth(): void {
          localStorage.removeItem(this.LS_KEY);
     }


     private set(key: string, value: string): void {
          if (localStorage.getItem(key)) localStorage.removeItem(key);
          localStorage.setItem(key, this.encrypt(value));
     }

     private get(key: string): string | null {
          const encrypted = localStorage.getItem(key);
          return encrypted ? this.decrypt(encrypted) : null;
     }

     private encrypt(value: string): string {
          return CryptoJS.AES.encrypt(value, this.SEC_KEY.trim()).toString();
     }

     private decrypt(text: string): string {
          return CryptoJS.AES.decrypt(text, this.SEC_KEY.trim()).toString(CryptoJS.enc.Utf8);
     }
}
