
import { Component, computed, effect, EnvironmentInjector, inject, model, OnInit, runInInjectionContext, signal, ViewChild } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationStart, Router } from '@angular/router';
import { IonApp, IonSplitPane, IonMenu, IonContent, IonItem, IonIcon, IonLabel, IonRouterOutlet, IonImg, IonFooter, IonHeader, IonToolbar, IonRow, IonCol , IonInput, IonButton, IonModal, IonAvatar, IonAccordion, IonAccordionGroup, AlertController,} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { BreakpointObserver, MediaMatcher } from '@angular/cdk/layout';

import { appsOutline, bookmarkOutline, business, chevronDownOutline, chevronForwardOutline, createOutline, closeOutline, people, warning } from 'ionicons/icons';
import { MsalService } from '@azure/msal-angular';
import { IDSEVService } from './services/auth/idsev.service';
import { RouterService } from './components/sev-breadcrumb/router.service';
import { environment } from 'src/environments/environment';

import { TooltipOptions } from 'primeng/api';
import { Popover, PopoverModule } from 'primeng/popover';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { ButtonModule } from 'primeng/button';
import { TieredMenuModule } from 'primeng/tieredmenu';
import { TooltipModule } from 'primeng/tooltip';

import { UserMenuOptionsService } from './services/ui-actions/user-menu-options.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { from } from 'rxjs';
import { MenuBuilderService, MenuItemHash } from './services/ui-actions/menu-builder.service';

import { HttpClient } from '@angular/common/http';
import { BrigadaService } from './services/api/brigadas.service';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [
    IonApp, CommonModule,FormsModule,
    IonSplitPane, IonMenu, IonContent, IonItem, IonIcon, IonLabel, IonRouterOutlet, IonImg, IonFooter, IonHeader, IonToolbar, IonRow, IonCol, IonInput, IonButton, IonModal, IonAvatar, IonAccordion, IonAccordionGroup,
    PopoverModule, InputGroupModule, InputGroupAddonModule, ButtonModule, TieredMenuModule, TooltipModule
  ],
})
export class AppComponent implements OnInit{

  isModalOpen = false;

  brigadas: any[] = [];

  mostrarFormulario = false;
  descripcionNuevaBrigada: string = '';
  idUnidadActual: number = 5;

  abrirModal() {
  this.isModalOpen = true;

  

}

cerrarModal() {
  this.isModalOpen = false;
}
  
  @ViewChild('opciones') poOpciones: Popover | undefined;
  @ViewChild('general') poGeneral: Popover | undefined;

  //Dependencia de inicializacion de MSAL
  //Carga controlada posterior a la inicialización
  #userMenu:  UserMenuOptionsService  | undefined;

  #mediaMatcher       = inject(MediaMatcher);
  #breakPointOnserver = inject(BreakpointObserver);
  #activeRouter       = inject(Router);
  #injector           = inject(EnvironmentInjector);
  #msal               = inject(MsalService);
  
  #menu               = inject(MenuBuilderService);
  #router             = inject(RouterService);
  #idsev              = inject(IDSEVService);
  
  #lastPointerEvent   = signal<PointerEvent>(<PointerEvent>{});
  #lastBuscarEvent    = signal<PointerEvent>(<PointerEvent>{});
  #mediaQueryList     = this.#mediaMatcher.matchMedia('(max-width: 990px)');
  #mediaQueryResponse = toSignal( from (this.#breakPointOnserver.observe([this.#mediaQueryList.media])) );
  
  isAccesoCurrentPage = signal(true);
  isStretchAvailableWidht = signal(this.#mediaQueryResponse()?.matches ?? false);

  isDevelopmentMode   = computed(()=> !environment.production);

  activeItemMenu      = signal<MenuItemHash>(new MenuItemHash());
  activeSubitemMenu   = computed(()=>this.activeItemMenu().items ?? []);
  criterioBusqueda    = model('');
  activeTooltipMenu   = signal<TooltipOptions>({tooltipEvent:'hover',tooltipPosition:'right',disabled: false});
  
  mediaQueryListMatch = signal(false);
  usuario             = {usuario:'',nombre:''}
  preview             = !environment.production;
  avatar: any         = false;

  menuItems           = signal<MenuItemHash[]>([]);

  constructor(private http: HttpClient, private brigadaService: BrigadaService, private alertController: AlertController) {
    addIcons({bookmarkOutline,appsOutline, createOutline, chevronForwardOutline, chevronDownOutline, closeOutline,  people, business, warning});
    effect(()=>{
      const newState = this.#mediaQueryResponse()?.matches ?? false;
      this.isStretchAvailableWidht.set(newState);
      this.activeTooltipMenu.set({tooltipEvent:'hover',tooltipPosition:'right',disabled: !newState});
    });
    effect(()=>{
      const {foto, nombre, usuario} = this.#idsev.usuarioActivo();
      this.avatar  = foto;
      this.usuario = {nombre, usuario};
    });
  }
  
  async ngOnInit(){
    await this.#msal.instance.initialize();
    this.addConflictedServicesSupport();
    this.defineMenuItems();
    this.addRouterObserver();
    this.brigadaService
  .consultarBrigadas()
  .subscribe((res: any) => {

    console.log(res);

    this.brigadas = res;

  });
    
  }
  
guardarBrigada() {

  const nuevaBrigada = {

    idUnidad: this.idUnidadActual,

    idCatBrigada: 9,

    nombreBrigada: this.descripcionNuevaBrigada,

    fechaActualizacion: new Date()

  };

  this.brigadaService
    .guardarBrigada(nuevaBrigada)
    .subscribe({
      next: (res: any) => {

        console.log('Guardado correctamente', res);

        this.cerrarModal();
        this.mostrarConfirmacion();

      },
      error: (err: any) => {

        console.error(err);

      }
    });

}

async mostrarConfirmacion() {

  const alert = await this.alertController.create({

    header: 'Éxito',

    message: 'Nueva brigada creada correctamente',

    buttons: ['OK']

  });

  await alert.present();

}

abrirBrigada(brigada: any) {

  console.log(brigada);

   this.#activeRouter.navigate([
    '/detalle-brigada',
    brigada.idcatBrigada
  ]);

}


  getToggleIcon(menuItem: MenuItemHash){
    const items = menuItem.items ?? [];
    return items.length > 0 ? 'chevron-down-outline' : '';
  }
  showToggleIconSupport(menuItem: MenuItemHash){
    const items = menuItem.items ?? [];
    return items.length == 0; 
  }

  buscar(){
    // Acción para buscador
    console.log({criterioBusqueda:this.criterioBusqueda()});

    // Desactivar popover si está activo
    if(this.isStretchAvailableWidht()){
      this.poGeneral?.hide();
    }
  }

  activarMenuItem(item: MenuItemHash, ev: any){
    this.activeItemMenu.set(item);
    this.#lastPointerEvent.set(ev);
    const items = item.items ?? [];
    if(this.isStretchAvailableWidht()){
      if(items.length > 0){
        this.poOpciones?.show(this.#lastPointerEvent());
      }else{
          const command = item?.command;
          if(command){
            command({});
          }
      }
    }else{
      if(items.length == 0){
        const command = item?.command;
          if(command){
            command({});
          }
      }
    }
  }

  activarMenuBusqueda(ev: any){
    this.poGeneral?.toggle(ev);
    this.#lastBuscarEvent.set(ev);
  }

  esGenero(genero: string){
    const generoAlmacenado = this.#idsev.usuarioActivo().curp.substring(10,11);
    return generoAlmacenado.toLowerCase()==genero.toLowerCase();
  };

  isMenuItemActivo(item: MenuItemHash){
    return this.activeItemMenu().equalsTo(item);
  }

  async mostrarOpciones() {
    await this.#userMenu?.mostrarOpciones();
  }

  addConflictedServicesSupport(){
    runInInjectionContext(this.#injector,()=>{
      this.#userMenu  = inject(UserMenuOptionsService);
    });
  }

  addRouterObserver(){
    this.#activeRouter.events.subscribe((event)=>{
      if(event instanceof NavigationStart){
        this.isAccesoCurrentPage.set(event.url=='/acceso');
      }
    });
  }

  defineMenuItems(){

  this.#menu

  .addItem(
    it1 => {
      it1
        .label('Inicio')
        .icon('home')
        .command(()=>this.loadPage('inicio'));
    }
  )

  .addItem(
    it2 => {

      it2
        .label('Constitución')
        .icon('escuelita')

        .addSubitem(
          sub1 => {
            sub1
              .label('Unidad')
              .icon('inicio')
              .command(()=>this.loadPage('unidad'));
          }
        )

        .addSubitem(
        sub2 => {
          sub2
            .label('Brigadas')
            .icon('dospersonas')
            .command(()=>this.loadPage('brigadas'));
          }
        )

        .addSubitem(
        sub3 => {
          sub3
            .label('Nueva brigada')
            .icon('signodemas')
            .command(()=>{
              this.isModalOpen = true;
            });
           }
        )

        .addSubitem(
        sub4 => {
          sub4
            .label('Acta constitutiva')
            .command(()=>this.loadPage('acta-constitutiva'));
          }
        )
                    

      }
    )

  .addItem(
    it3 => {
      it3
        .label('Simulacros')
        .icon('megafono')
        .command(()=>this.loadPage('simulacros'));
    }
  );

  this.menuItems.set(this.#menu.items());
}

  loadPage( page : string){
    this.#router.root([page]);
    this.poOpciones?.hide();
  }
}
