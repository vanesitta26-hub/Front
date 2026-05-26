import { Component, computed, effect, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, LoadingController, ToastController, IonGrid, IonRow, IonCol, IonImg, IonText, IonCard, IonCardContent, IonButton, IonIcon, NavController } from '@ionic/angular/standalone';
import { MsevService } from 'src/app/services/auth/msev.service';
import { IDSEVService } from 'src/app/services/auth/idsev.service';
import { environment } from 'src/environments/environment';
import { appInfo } from 'src/environments/app-info';
import { RouterService } from 'src/app/components/sev-breadcrumb/router.service';
import { UserMenuOptionsService } from 'src/app/services/ui-actions/user-menu-options.service';

@Component({
  selector: 'app-acceso',
  templateUrl: './acceso.page.html',
  styleUrls: ['./acceso.page.scss'],
  standalone: true,
  imports: [IonIcon, IonButton, IonCardContent, IonCard, IonText, IonImg, IonCol, IonRow, IonGrid, IonContent, CommonModule, FormsModule]
})
export class AccesoPage implements OnInit {

  #userMenu = inject(UserMenuOptionsService);

  #loading = inject(LoadingController);
  #router  = inject(RouterService);
  #toast   = inject(ToastController);
  #nav     = inject(NavController);

  #msev    = inject(MsevService);
  #idsev   = inject(IDSEVService);

  #isValidAccount = computed(()=>this.#msev.isLoggedIn()==true);

  appInfo = computed(()=>appInfo);

  constructor() { 
    effect(
      ()=>{
        if(this.#isValidAccount()){
          this.validarCuenta();
        }
      }
    );
  }

  ngOnInit() {
    let nav = this.#nav;
  }

  async login(){
    const loading = await this.#loading.create({
      message:'Redirigiendo al sitio de autenticación.<br>Por favor espere.',
      spinner: 'crescent'
    });
    loading.present();
    setTimeout(
      ()=>{
        this.#msev.login();
      },
      1000);
  }

  async validarCuenta(){
    const loading = await this.#loading.create({message:'Verificando permisos',spinner:'crescent'});
    loading.present();
    const loginRequest = await this.#idsev.getProfile(<string>this.#msev.userName(),this.#msev.accountId());
    if(
      loginRequest.isCompleted()    && 
     !loginRequest.isErrorPresent() &&
     !loginRequest.isState(404)
   ){
      this.#router.go(['inicio']);
      this.#idsev.getPhoto(this.#msev.accessToken()?? '');
   }else{
    this.mensaje('Su perfil no cuenta con privilegios para acceder a esta aplicación');
   }
   loading.dismiss();
  }

  async mensaje(message: string, duration = 3500){
    const toast = await this.#toast.create({message,duration, position:'top',cssClass:'error'});
    toast.present();
  }

  async mostrarAcercaDe(){
    await this.#userMenu.mostrarAcercaDe();
  }

  isDevelopMode(){
    return !environment.production;
  }
}
