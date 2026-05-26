import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonButton, IonIcon, ModalController, IonAvatar, IonLabel, IonItem, IonText } from '@ionic/angular/standalone';
import { IDSEVService } from 'src/app/services/auth/idsev.service';
import { addIcons } from 'ionicons';
import { closeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [IonText, IonItem, IonLabel, IonAvatar, IonIcon, IonButton, IonContent, CommonModule, FormsModule]
})
export class PerfilPage implements OnInit {

  idsev = inject(IDSEVService);

  #modal = inject(ModalController);

  constructor() {
    addIcons({closeOutline});
  }

  ngOnInit() {
  }

  cerrar(){
    this.#modal.dismiss();
  }

}
