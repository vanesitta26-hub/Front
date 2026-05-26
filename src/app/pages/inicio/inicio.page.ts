import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonContent, IonGrid, IonCol, IonRow, IonCard, IonCardContent, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle,  IonIcon } from '@ionic/angular/standalone';


import { SEVBreadcrumbComponent } from "../../components/sev-breadcrumb/sev-breadcrumb.component";

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle,
    IonCardContent,
    IonCard,
    IonRow,
    IonCol,
    IonGrid,
    IonContent,
    CommonModule,
    FormsModule,
     IonIcon,
    /* Componentes SEV */
    SEVBreadcrumbComponent
]
})
export class InicioPage implements OnInit {  

  constructor() {}
  
 

ngOnInit() {
  
}
}
