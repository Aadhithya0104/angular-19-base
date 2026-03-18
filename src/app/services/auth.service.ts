import {inject, Injectable} from '@angular/core';
import {DataService} from './data.service';
import {LoginPayload, LogoutPayload, TokenReponse} from '../models/auth';
import {CryptoService} from './crypto.service';
import {SessionService} from './session.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  dataService = inject(DataService)
  cryptoService = inject(CryptoService);
  sessionService = inject(SessionService)

  constructor() { }

  async login(data: LoginPayload) {
    data.password = this.cryptoService.encryptEncode(data.password);
    const res = await this.dataService.post<TokenReponse>("/auth/login", data)
    if (res.success && res.accessToken) {
      this.sessionService.create(res.accessToken)
    }
    return res
  }

  async adminLogin(data: LoginPayload) {
    data.password = this.cryptoService.encryptEncode(data.password);
    const res = await this.dataService.post<TokenReponse>("/auth/admin-login", data)
    if (res.success && res.accessToken) {
      this.sessionService.create(res.accessToken)
    }
    return res
  }

  changePassword(data: any) {
    return this.dataService.post<any>("/auth/changepassword", data)
  }

  forgotPassword(data: any) {
    return this.dataService.post<any>("/auth/forgotpassword", data)
  }

  logout(data: any) {
    return this.dataService.post<any>("/auth/logout", data)
  }

  async logoutIfTokenExpired() {
    if (this.sessionService.isTokenExpired()) {
      let payload: LogoutPayload = {
        userId: this.sessionService.session()?.userId!
      }
      void this.logout(payload)
    }
  }
}
