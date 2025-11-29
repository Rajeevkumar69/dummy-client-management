import { Component, OnInit } from '@angular/core';

@Component({
     selector: 'app-dashboard',
     templateUrl: './dashboard.component.html',
     styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

     public loading:boolean = true;

     constructor() { }

     ngOnInit(): void {
          setTimeout(() => {
               this.loading = false;
          }, 2000);
     }
}
