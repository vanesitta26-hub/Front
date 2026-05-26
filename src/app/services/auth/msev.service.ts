import { computed, effect, Injectable } from '@angular/core';
import { from } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { MsalService } from '@azure/msal-angular';
import { AccountInfo } from '@azure/msal-browser';

@Injectable({
  providedIn: 'root'
})
export class MsevService {

  #redirectReponse   = toSignal( from( this.msal.instance.handleRedirectPromise() ) );
  #activeAccount     = computed( () => this.#redirectReponse()?.account );
  #msalHomeAccountId = computed( () => this.#activeAccount()?.homeAccountId ?? '' );
  #msalAccount       = computed( () => this.msal.instance.getAccountByHomeId(this.#msalHomeAccountId()) );

  isLoggedIn         = computed( () => this.#activeAccount() != null);
  userName           = computed( () => this.#msalAccount()?.username ?? '' );
  name               = computed( () => this.#msalAccount()?.name ?? '' );
  accountId          = computed( () => this.#msalAccount()?.localAccountId ?? '' );
  accessToken        = computed( () => this.#redirectReponse()?.accessToken );

  constructor(
    private msal: MsalService
  ) {
    effect(()=>{this.msal.instance.setActiveAccount(<AccountInfo>this.#activeAccount());});
  }
  
  async initialize(){await this.msal.instance.initialize();}
  login(){this.msal.loginRedirect();}
  logout(){this.msal.logout();}
  directLogout(){this.msal.instance.logout({account: this.#msalAccount()})}
}
