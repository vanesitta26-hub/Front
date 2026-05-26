import { Routes } from '@angular/router';
import { ProfileAccessGuard } from './services/guards/profile-access-guard.service';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'acceso',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    loadComponent: () => import('./pages/inicio/inicio.page').then( m => m.InicioPage),
    canActivate:[ProfileAccessGuard],
    data:{id:'InicioPage', label:'Inicio'}
  },
  {
    path: 'acceso',
    loadComponent: () => import('./pages/acceso/acceso.page').then( m => m.AccesoPage),
    data:{id:'AccesoPage',label:'Acceso'}
  },
  {
    path: 'constitucion',
    loadComponent: () => import('./pages/constitucion/constitucion.page').then( m => m.ConstitucionPage)
  },
  {
    path: 'unidad',
    loadComponent: () => import('./pages/unidad/unidad.page').then( m => m.UnidadPage)
  },
  {
    path: 'brigadas',
    loadComponent: () => import('./pages/brigada/brigada.page').then( m => m.BrigadasPage)
  },
  {
    path: 'simulacros',
    loadComponent: () => import('./pages/simulacros/simulacros.page').then( m => m.SimulacrosPage)
  },
  {
    path: 'detalle-brigada',
    loadComponent: () => import('./pages/detalle-brigada/detalle-brigada.page').then( m => m.DetalleBrigadaPage)
  },  {
    path: 'acta-constitutiva',
    loadComponent: () => import('./pages/acta-constitutiva/acta-constitutiva.page').then( m => m.ActaConstitutivaPage)
  },
  {
    path: 'simulacros',
    loadComponent: () => import('./pages/simulacros/simulacros.page').then( m => m.SimulacrosPage)
  },



  /* Inicio de seccion: sev-template-snipet, NO BORRAR o modificar las lineas de aqu en edelante */
];
