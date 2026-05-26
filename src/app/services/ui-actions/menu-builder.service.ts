import { Injectable, signal } from '@angular/core';
import { MenuItem } from 'primeng/api';

export class MenuItemHash implements MenuItem{
  private __hashTime: number = Date.now();
  constructor(){this.__hashTime = Math.random()}
  public label?: string = '';
  public icon?: string = '';
  public command?: (event?: any)=>void = (event)=>{};
  public items?: MenuItem[] = [];
  public equalsTo(item: MenuItemHash){return item.__hashTime == this.__hashTime }
}
export class MenuSubItemBuilder{
  #parent: any;
  #label: string = '';
  #icon: string = '';
  #command = (event: any)=>{};
  constructor(initializator: any){
    this.#parent = initializator;
  }
  label(label: string){
    this.#label = label;
    return this;
  }
  icon(icon: string){
    this.#icon= icon;
    return this;
  }
  piIcon(icon: string){
    this.#icon= `pi pi-${icon}`;
    return this;
  }
  command(command: (event:any)=> void){
    this.#command= command;
    return this;
  }
  build():MenuItem{
    const newItem = new MenuItemHash();
    newItem.label   = this.#label;
    newItem.icon    = this.#icon;
    newItem.command = this.#command;
    return newItem;
  }
}

export class MenuItemBuilder{
  #parent: any;
  #label: string = '';
  #icon: string = '';
  #command= (param: any)=>{};
  #items: MenuItem[] = [];
  constructor(initializator: any){
    this.#parent = initializator;
  }
  label(label: string){
    this.#label = label;
    return this;
  }
  icon(icon: string){
    this.#icon= icon;
    return this;
  }
  command(command: (event: any)=> void){
    this.#command= command;
    return this;
  }
  addSubitem(resolver: (item: MenuSubItemBuilder) => void){
    const newItem = new MenuSubItemBuilder(this);
    resolver.apply(null,[newItem]);
    this.#items.push(newItem.build());
    return this;
  }
  build():MenuItemHash{
    const newItem = new MenuItemHash();
    newItem.label   = this.#label;
    newItem.icon    = this.#icon;
    newItem.command = this.#command;
    newItem.items   = this.#items;
    return newItem;
  }
}

@Injectable({
  providedIn: 'root'
})
export class MenuBuilderService {
  items= signal<MenuItemHash[]>([]);
  constructor() { }
  addItem(resolver: (item: MenuItemBuilder) => void){
    const newItem = new MenuItemBuilder(this);
    resolver.apply(null,[newItem]);
    this.items.update(
      i => [...i, newItem.build()]
    );
    return this;
  }
}
