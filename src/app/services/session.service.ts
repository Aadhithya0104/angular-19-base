import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import * as jwtDecode from "jwt-decode"
import { SessionData } from '../models/session';
import {CryptoService} from './crypto.service';
// import {AccessToken} from '../models/auth';


@Injectable({
  providedIn: 'root'
})
export class SessionService {
  cryptoService = inject(CryptoService);
  localStorageSessionKey = environment.apiBaseUrl + '-AuthData';

  #sessionSignal = signal<SessionData | null>(null);
  session = this.#sessionSignal.asReadonly()

  isLoggedIn = computed(() => !!this.session());


  constructor() {
    this.loadFromLocalStorage();
  }

  create(accessToken: string) {
    let decodedToken = jwtDecode.jwtDecode<any>(accessToken);
    const userDetails = this.decryptToken(decodedToken);

    const sessionData: SessionData = {
      ...decodedToken,
      accessToken: accessToken
    }

    localStorage.setItem(this.localStorageSessionKey, JSON.stringify(sessionData))
    const decryptedSessionData = this.updateSessionDataWithUserDetails(sessionData, userDetails)
    this.#sessionSignal.set(decryptedSessionData)
  }


  loadFromLocalStorage() {
    const jsonData: any = localStorage.getItem(this.localStorageSessionKey);

    if (jsonData) {
      const sessionData = JSON.parse(jsonData)
      const userDetails = this.decryptToken(sessionData)

      const decryptedSessionData = this.updateSessionDataWithUserDetails(sessionData, userDetails)
      this.#sessionSignal.set(decryptedSessionData)
    }
  }

  accessToken() {
    return this.session()?.accessToken;
  }

  updateSessionDataWithUserDetails(sessionData:any, userDetails:any) {
    return {
      ...sessionData,
      userId: userDetails.userId,
      roleId: userDetails.roleId,
      roleName: userDetails.roleName,
      email: userDetails.email,
      mobileNo: userDetails.mobileNo
    }
  }


  decryptToken(decodedToken: any) {
    return JSON.parse(this.cryptoService.decodeDecrypt(decodedToken.code));
  }

  clear() {
      localStorage.removeItem(this.localStorageSessionKey);
      this.#sessionSignal.set(null)
  }

  isTokenExpired() {
    const session = this.session();
    const currentDate = new Date().getTime();
    return session && session.exp >= currentDate;
  }
}
