import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonModal,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-brigadas',
  templateUrl: './brigadas.page.html',
  styleUrls: ['./brigadas.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonModal,
    IonButton,
    CommonModule,
    FormsModule
  ]
})

export class BrigadasPage implements OnInit {

 

  constructor() { }

  ngOnInit() {

    this.obtenerBrigadas();

  }

  obtenerBrigadas(){

  

  }

  

}