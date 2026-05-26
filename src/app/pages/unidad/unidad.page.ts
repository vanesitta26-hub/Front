import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonMenuButton,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';


@Component({
  selector: 'app-unidad',
  templateUrl: './unidad.page.html',
  styleUrls: ['./unidad.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonInput, IonSelect, IonSelectOption, IonButton, IonIcon, CommonModule, FormsModule]
})
export class UnidadPage implements OnInit {

  integrantes = [

  {
    nombre: 'GEORGINA VICTORIA RINCON LANDEROS',
    cargo: 'Responsable de la Unidad Interna',
    funcion: 'Docente/Profesor',
    origen: 'Empleado',
    telefono: '(228)1104312',
    correo: 'rila67@hotmail.com',
    direccion: 'CALLE 2 NUM. 117A',
    rfc: 'RILG671223965',
    tipo: 'responsable'
  },

  {
    nombre: 'CESAR EMIR CONTRERAS MOLINA',
    cargo: 'Responsable Suplente',
    funcion: 'Docente',
    origen: 'Empleado',
    telefono: '(228)9999999',
    correo: 'cesar@hotmail.com',
    direccion: 'XALAPA',
    rfc: 'CESA990101',
    tipo: 'suplente'
  },

  {
    nombre: 'LIZZETH ANABEL DELGADILLO LOPEZ',
    cargo: 'Jefe de Piso',
    funcion: 'Docente',
    origen: 'Empleado',
    telefono: '(228)8888888',
    correo: 'liz@hotmail.com',
    direccion: 'XALAPA',
    rfc: 'LIZZ010101',
    tipo: 'integrante'
  }

  

];

integranteSeleccionado:any;

  constructor() {

    this.integranteSeleccionado = this.integrantes[0];
   }

  ngOnInit() {
  }


  
}
