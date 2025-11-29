import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SidebarItem, SidebarSubItem } from '../../../../shared/interfaces/side-menu.interface';
import { SidebarRoute } from '../../../../shared/enums/side-menu.enum';

@Component({
     selector: 'app-sidebar',
     templateUrl: './sidebar.component.html',
     styleUrl: './sidebar.component.scss'
})

export class SidebarComponent implements OnInit {
     public visible: boolean = true;
     public activeRoute: string = '';

     public sidebarItems: SidebarItem[] = [
          {
               label: 'Dashboard',
               icon: 'pi pi-home',
               route: SidebarRoute.Dashboard
          },
          {
               label: 'Bookmarks',
               icon: 'pi pi-bookmark',
               route: SidebarRoute.Bookmarks
          },
          {
               label: 'Reports',
               icon: 'pi pi-chart-line',
               expanded: false,
               subItems: [
                    { label: 'Revenue', icon: 'pi pi-table', route: SidebarRoute.Revenue },
                    { label: 'Expenses', icon: 'pi pi-wallet', route: SidebarRoute.Expenses }
               ]
          }
     ];

     constructor(
          private router: Router
     ) {
          this.activeRoute = this.router.url;
     }

     ngOnInit(): void {
     }

     public navigate(item: SidebarItem | SidebarSubItem) {
          if ('subItems' in item && item.subItems?.length) {
               item.expanded = !item.expanded;
          } else if ('route' in item && item.route) {
               this.router.navigate([item.route]);
               this.activeRoute = item.route || '';
          }
     }

     public isActive(route?: SidebarRoute): boolean {
          return this.activeRoute === route;
     }
}
