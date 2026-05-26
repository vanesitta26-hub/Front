import { Component, computed, effect, inject, model, OnInit, signal } from '@angular/core';
import { IonBreadcrumbs, IonBreadcrumb } from '@ionic/angular/standalone';
import { RouterItem, RouterService } from './router.service';
@Component({
  standalone: true,
  selector: 'sev-breadcrumb',
  imports:[IonBreadcrumbs, IonBreadcrumb],
  templateUrl: './sev-breadcrumb.component.html',
  styleUrls: ['./sev-breadcrumb.component.scss'],
})
export class SEVBreadcrumbComponent  implements OnInit {

  #router = inject(RouterService);
  
  items = signal(this.#router.items());

  constructor() {
    effect(()=>{
      this.items.set(this.#router.items());
    });
  }

  ngOnInit() {
    this.#router.init();
  }

  navigateTo(resource:RouterItem){
    this.#router.moveTo(resource);
  }
}
