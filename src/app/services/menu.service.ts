import {inject, Injectable, signal} from '@angular/core';
import {DataService} from './data.service';
import {Menu} from '../models/menu';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  dataService = inject(DataService)

  #activeMenuSignal = signal<Menu | null>(null)
  activeMenu = this.#activeMenuSignal.asReadonly()

  #menuSignal = signal<Menu[]>([])
  menu = this.#menuSignal.asReadonly()

  get() {
    return this.dataService.get<Menu[]>("/user/menu")
  }

  setActiveMenu(menu: Menu) {
    this.#activeMenuSignal.set(menu)
  }
}
