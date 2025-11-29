import { SidebarRoute } from "../enums/side-menu.enum";

export interface SidebarSubItem {
     label: string;
     icon: string;
     route: SidebarRoute;
}

export interface SidebarItem {
     label: string;
     icon: string;
     route?: SidebarRoute;
     subItems?: SidebarSubItem[];
     expanded?: boolean;
}