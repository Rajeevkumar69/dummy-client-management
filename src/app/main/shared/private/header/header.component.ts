import { Component, OnInit } from '@angular/core';
import { PrimeNGConfig } from 'primeng/api';
import { AuthService } from '../../../../shared/services/auth.service';

@Component({
     selector: 'app-header',
     templateUrl: './header.component.html',
     styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
     public userMenuVisible: boolean = false;
     public darkMode: boolean = false;

     constructor(
          private primengConfig: PrimeNGConfig,
          private _authService: AuthService,
     ) { }

     ngOnInit(): void {

     }

     public toggleTheme(): void {
          this.darkMode = !this.darkMode;
          document.body.classList.toggle('dark-theme', this.darkMode);
     }

     public logout() {
          this._authService.logout()
     }
}
