import { Component, inject, input, output, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { ViewModeService } from '../../services/view-mode.service';
import { Menu } from '../../models/menu';
import {SessionService} from '../../services/session.service';
import {MenuService} from '../../services/menu.service';

@Component({
  selector: 'app-sidebar',
  imports: [MatIconModule, RouterModule, MatButtonModule, CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  router = inject(Router);
  menuService = inject(MenuService)
  viewModeService = inject(ViewModeService);
  menu = signal<Menu[]>(menu);
  activeMenu = signal<any>({});
  closingIndex = signal<number | null>(null);
  activeUrl = signal('');
  viewMode = this.viewModeService.viewMode;
  menuSelected = output<Menu>();
  submenuSelected = output<boolean>();
  sideNavCollapsed = input<boolean | null>(false);

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event) => {
        if (event.urlAfterRedirects != '/') {
          this.activeUrl.set(event.urlAfterRedirects);
          this.setActiveMenu(event);
        }
      });
  }

  async getMenu() {
    const res = await this.menuService.get()
  }

  onMenuItemClick(activeIndex: any) {
    this.menuSelected.emit(this.menu()[activeIndex]);
    if (!this.menu()[activeIndex]?.submenu?.length && this.viewModeService.viewMode() !== 'lg') {
      this.viewModeService.closeSideNav();
    }
    this.menu.update((menu) => {
      return menu.map((item, index) => {
        if (item.active) {
          this.closingIndex.set(index);
        }
        if (index === activeIndex) {
          item.active = true;
          this.menuService.setActiveMenu(item)

          item.submenu.forEach((subitem) => {
            subitem.active = subitem.path === this.activeUrl();
            if (subitem.path === this.activeUrl()) this.menuService.setActiveMenu(subitem)
          });
        } else {
          if (item.path !== this.activeUrl()) {
            item.active = false;
          }
          item.submenu.forEach((subitem) => {
            subitem.active = false;
          });
        }
        return item;
      });
    });
  }

  onSubmenuItemClick(menuItemIndex: number, submenuItemIndex: number) {
    this.submenuSelected.emit(true);
    if (this.viewModeService.viewMode() !== 'lg') {
      this.viewModeService.closeSideNav();
    }
    this.menu.update((menu) => {
      menu[menuItemIndex].submenu.forEach((subItem, index) => {
        subItem.active = index === submenuItemIndex;
        if (index === submenuItemIndex) this.menuService.setActiveMenu(subItem)
      });
      return menu;
    });
  }

  onListItemAnimationEnd(event: any) {
    if (event.animationName.includes('collapse') && this.closingIndex()) {
      this.closingIndex.set(null);
    }
  }

  setActiveMenu(event: NavigationEnd) {
    this.menu.update((menu) => {
      return menu.map((item) => {
        if (!item.submenu?.length) {
          item.active = item.path === event.urlAfterRedirects;
          if (item.path === event.urlAfterRedirects) this.menuService.setActiveMenu(item)
        } else {
          item.submenu.forEach((subitem) => {
            item.active = false;
            if (subitem.path === event.urlAfterRedirects) {
              subitem.active = true;
              item.active = true;
              this.menuService.setActiveMenu(subitem)
            } else {
              subitem.active = false;
            }
          });
        }
        return item;
      });
    });
  }
}

const menu = [
  {
    id: 1,
    parentId: null,
    path: '/dashboard',
    title: 'Dashboard',
    icon: 'speed',
    active: false,
    class: '',
    badge: '',
    badgeClass: '',
    isExternalLink: false,
    sequenceNo: 1,
    isVisible: true,
    controlAccess: {
      canAdd: true,
      canEdit: true,
      canView: true,
      canDelete: true,
      canDeActivate: true,
      canActivate: true,
      canReset: true,
      canHistory: true,
      canDownload: true,
    },
    submenu: [],
  },
  {
    id: 7,
    parentId: null,
    path: '/users',
    title: 'Users',
    icon: 'table',
    active: false,
    class: '',
    badge: '',
    badgeClass: '',
    isExternalLink: false,
    sequenceNo: 4,
    isVisible: true,
    controlAccess: {
      canAdd: true,
      canEdit: true,
      canView: true,
      canDelete: true,
      canDeActivate: true,
      canActivate: true,
      canReset: true,
      canHistory: true,
      canDownload: true,
    },
    submenu: [],
  },
  {
    id: 3,
    parentId: null,
    path: '/form',
    title: 'Form components',
    icon: 'article',
    active: false,
    class: '',
    badge: '',
    badgeClass: '',
    isExternalLink: false,
    sequenceNo: 3,
    isVisible: true,
    controlAccess: {
      canAdd: true,
      canEdit: true,
      canView: true,
      canDelete: true,
      canDeActivate: true,
      canActivate: true,
      canReset: true,
      canHistory: true,
      canDownload: true,
    },
    submenu: [],
  },
  {
    id: 5,
    parentId: null,
    path: '',
    title: 'Reports',
    icon: 'report',
    active: false,
    class: '',
    badge: '',
    badgeClass: '',
    isExternalLink: false,
    sequenceNo: 5,
    isVisible: true,
    controlAccess: {
      canAdd: true,
      canEdit: true,
      canView: true,
      canDelete: true,
      canDeActivate: true,
      canActivate: true,
      canReset: true,
      canHistory: true,
      canDownload: true,
    },
    submenu: [
      {
        id: 51,
        parentId: 5,
        path: '/report',
        title: 'Report',
        active: false,
        icon: '',
        class: '',
        badge: '',
        badgeClass: '',
        isExternalLink: false,
        sequenceNo: 1,
        isVisible: true,
        controlAccess: {
          canAdd: true,
          canEdit: true,
          canView: true,
          canDelete: true,
          canDeActivate: true,
          canActivate: true,
          canReset: true,
          canHistory: true,
          canDownload: true,
        },
        submenu: [],
      },
    ],
  }
];
