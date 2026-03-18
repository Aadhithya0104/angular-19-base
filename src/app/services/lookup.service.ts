import { inject, Injectable } from '@angular/core';
import { LookUpResponse } from '../models/lookup';
import { DataService } from './data.service';

@Injectable({
  providedIn: 'root'
})
export class LookupService {
  dataService = inject(DataService)

  constructor() { }

  getRole() {
    return this.dataService.get<LookUpResponse[]>("/lookup/role")
  }

  status() {
    return this.dataService.get("/lookup/status")
  }
}
