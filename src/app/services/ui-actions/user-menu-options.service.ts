import { inject, Injectable } from '@angular/core';
import { ActionSheetController, ModalController , AlertController, LoadingController} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { informationCircleOutline, logOutOutline, personCircleOutline } from 'ionicons/icons';

import { PerfilPage } from 'src/app/pages/modals/perfil/perfil.page';
import { AcercaDePage } from 'src/app/pages/modals/acerca-de/acerca-de.page';

import { IDSEVService } from '../auth/idsev.service';
import { MsevService } from '../auth/msev.service';


@Injectable({
  providedIn: 'root'
})
export class UserMenuOptionsService {

  #actionSheet = inject(ActionSheetController);
  #modal       = inject(ModalController);
  #alert       = inject(AlertController);
  #loading     = inject(LoadingController)

  #idSev       = inject(IDSEVService);
  #msev        = inject(MsevService);

  presentingElement!: HTMLElement | undefined;
  
  constructor() { 
    addIcons({personCircleOutline, informationCircleOutline, logOutOutline})
  }

  async mostrarOpciones(){
    this.presentingElement = <HTMLElement> document.querySelector('.ion-page');
    const actionSheet = await this.#actionSheet.create({
      header: this.#idSev.usuarioActivo().nombre,
      subHeader : 'Opciones disponibles',
      buttons: [
        {
          text: 'Mi perfil',
          icon: personCircleOutline,
          handler: async ()=> await this.mostrarPerfil()
        },
        {
          text: 'Acerca de ésta aplicación',
          icon: informationCircleOutline,
          handler: async ()=> await this.mostrarAcercaDe()
        },
        {
          text: 'Cerrar sesión',
          icon: logOutOutline,
          handler: async () => await this.confirmarLogout()
        },
        {
          text: 'Cancelar',
          role: 'cancel',
          data: {
            action: 'cancel',
          },
        },
      ],
    });
    actionSheet.present();
  }

  async mostrarPerfil(){
    this.presentingElement = <HTMLElement> document.querySelector('.ion-page');
    const modal = await this.#modal.create(
      {
        component: PerfilPage,
        cssClass: 'modal-profile',
        // presentingElement: this.presentingElement
      }
    );
    modal.present();
  }
  async mostrarAcercaDe(){
    this.presentingElement = <HTMLElement> document.querySelector('.ion-page');
    const modal = await this.#modal.create(
      {
        component: AcercaDePage,
        //presentingElement: this.presentingElement
      }
    );
    modal.present();
  }

  async confirmarLogout(){
    const alert = await this.#alert.create(
      {
        header: this.#idSev.usuarioActivo().nombre,
        subHeader: 'Confirmación',
        message: 'Esta operación cerrará la sesión en este dispositivo<br><br>¿Desea continuar?',
        buttons:[
          'No, volver',
          {
            text: 'Si, salir',
            handler: ()=> this.invocarCierreSesion()
          }
        ]
      }
    );
    alert.present();
  }

  async invocarCierreSesion(){
    const loading = await this.#loading.create({
      message:'Enviando solicitud de cierre de sesión<br><br>Espere un momento'
    });
    loading.present();
    this.#msev.directLogout();
  }
}
