import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-detalle-brigada',
  templateUrl: './detalle-brigada.page.html',
  styleUrls: ['./detalle-brigada.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class DetalleBrigadaPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
