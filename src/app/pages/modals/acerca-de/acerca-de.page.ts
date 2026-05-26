import { Component, computed, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonButtons, IonButton, IonIcon, ModalController, IonImg, IonItem, IonLabel, IonFooter, IonText, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle } from '@ionic/angular/standalone';
import { appInfo } from 'src/environments/app-info';
import { IDSEVService } from 'src/app/services/auth/idsev.service';
import { addIcons } from 'ionicons';
import { closeOutline, callOutline, mailOutline } from 'ionicons/icons';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-acerca-de',
  templateUrl: './acerca-de.page.html',
  styleUrls: ['./acerca-de.page.scss'],
  standalone: true,
  imports: [IonCardSubtitle, IonCardHeader, IonCardContent, IonCard, IonText, IonFooter, IonLabel, IonItem, IonImg, IonIcon, IonButton, IonButtons, IonContent, IonHeader, IonToolbar, CommonModule, FormsModule]
})
export class AcercaDePage implements OnInit {

  appInfo = computed(()=>appInfo);

  idsev = inject(IDSEVService);

  #modal = inject(ModalController);

  presentingElement!: HTMLElement | null;

  constructor() {
    addIcons({closeOutline,callOutline,mailOutline});
  }

  ngOnInit() {
    this.presentingElement = document.querySelector('.ion-page');
  }

  cerrar(){
    this.#modal.dismiss();
  }

  privacyLocation(){
    return this.appInfo().privacy;
  }

  isPresentContact(){
    return (this.appInfo().contact.email.length + this.appInfo().contact.phone.length) >0;
  }
  isDevelopMode(){
    return !environment.production;
  }

}
