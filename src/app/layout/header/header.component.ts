import { Component, effect, inject, OnInit, signal } from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import {MatBadgeModule} from '@angular/material/badge';
import { ViewModeService } from '../../services/view-mode.service';
import { SessionService } from '../../services/session.service';
import {MatMenuModule} from "@angular/material/menu";
import {Router} from '@angular/router';
import {AppRoutes} from '../../enums/app-routes';


@Component({
  selector: 'app-header',
  imports: [MatFormFieldModule, MatSelectModule, MatInputModule, ReactiveFormsModule, MatIconModule, MatButtonModule, MatBadgeModule, MatMenuModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {
  viewModeService = inject(ViewModeService)
  sessionService = inject(SessionService)
  router = inject(Router)
  viewMode = this.viewModeService.viewMode

  ngOnInit(): void {
  }

  openSideNav() {
    this.viewModeService.openSideNav()
  }

  async onSignOut() {
    // const res = await this.authService.logout()
    this.sessionService.clear()
    void this.router.navigate([AppRoutes.Login])
  }
}
