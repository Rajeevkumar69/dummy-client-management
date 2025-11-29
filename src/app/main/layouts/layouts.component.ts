import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../shared/services/auth.service';

@Component({
     selector: 'app-layouts',
     templateUrl: './layouts.component.html',
     styleUrl: './layouts.component.scss'
})
export class LayoutsComponent implements OnInit {

     public isUserLoggedIn: boolean = false;

     constructor(
          private _authService: AuthService
     ) {

     }

     ngOnInit(): void {
          this.isUserLoggedIn = this._authService.isLoggedIn();
     }

}
