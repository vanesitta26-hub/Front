import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
   IonHeader,
  IonToolbar,
  IonContent,
  IonTitle,
  IonButton,
  IonIcon,
  IonCard,
  IonCardContent,
  IonModal,
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonToggle
} from '@ionic/angular/standalone';
@Component({
  selector: 'app-simulacros',
  templateUrl: './simulacros.page.html',
  styleUrls: ['./simulacros.page.scss'],
  standalone: true,
  imports: [IonHeader,
IonToolbar,
IonTitle,
IonContent,
IonButton,
IonIcon,
IonCard,
IonCardContent,
IonModal,
IonInput,
IonTextarea,
IonSelect,
IonSelectOption, CommonModule, FormsModule,  IonToggle]
})
export class SimulacrosPage implements OnInit {

  isModalOpen = false;

abrirModal(){

  this.isModalOpen = true;

}

cerrarModal(){

  this.isModalOpen = false;

}

  constructor() { }

  ngOnInit() {
  }

}
