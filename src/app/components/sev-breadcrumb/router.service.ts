import { inject, Injectable, signal, } from '@angular/core';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular/standalone';

export class RouterItem {
  index:number=0;
  id:string='';
  label:string='';
  path: string[]=[];
  pathDefinition : string = '';
}

@Injectable({
  providedIn: 'root'
})
export class RouterService {
  public static readonly DIRECTION_FORWARD = 'forward';
  public static readonly DIRECTION_BACKWARD = 'backward';
  public static readonly DIRECTION_ROOT = 'root';

  #nav    = inject(NavController);
  #router = inject(Router);
  items   = signal<RouterItem[]>([]);

  constructor(){}

  init(){}

  private getPathDefinition(path: string[]){
    const matchedTarget = Array.from(this.#router.config).filter(
      r => this.pathMatch(path, r.path ?? '') 
    )
    const structuredMatchedTarget = <RouterItem[]> matchedTarget.map( 
      r => {
        const data = r.data ?? {id:'',label:''};
        const result = new RouterItem();
        result.index= -1,
        result.id   = data['id'];
        result.label= data['label'];
        result.path = path;
        result.pathDefinition = r.path ?? '';
        return  result;
      });
      return <RouterItem> (structuredMatchedTarget.length > 0 ? structuredMatchedTarget[0] : null);
  }

  private pathMatch(solicited: string[], structured: string){
    const definition = structured.split('/').map(e=>e.startsWith(':')?'[a-zA-Z0-9-]+':e).join('/');
    const expresion = new RegExp(`^${definition}$`);
    return expresion.test(solicited.join('/'));
  }

  async moveTo(target: RouterItem){
    this.items.update( is => {is.splice(target.index);return is});
    return this.go(target.path, RouterService.DIRECTION_BACKWARD, true);
  }

  async go(target: string[] | RouterItem, direction: string = RouterService.DIRECTION_FORWARD, injectItem: boolean = true){
    const routerItem = target instanceof RouterItem ? target : this.getPathDefinition(target);
    switch(direction){
      case RouterService.DIRECTION_BACKWARD:
        this.#nav.setDirection('back');
        break;
        case RouterService.DIRECTION_ROOT:
          this.items.set([]);
          this.#nav.setDirection('root');
          break;
        default:
          this.#nav.setDirection('forward');
    }
    this.#router.navigate(routerItem.path);
    if(injectItem){
      routerItem.index = this.items().length;
      this.items.update(is => [...is, routerItem]);
    }
    return true;
  }

  back = async(path: string[], injectItem: boolean= true)=> await this.go(path,RouterService.DIRECTION_BACKWARD, injectItem);
  root = async(path: string[])=>await this.go(path,RouterService.DIRECTION_ROOT);

}
