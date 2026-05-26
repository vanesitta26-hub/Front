import { inject } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot, UrlTree } from "@angular/router";
import { Observable } from "rxjs";
import { IDSEVService } from "../auth/idsev.service";

export const ProfileAccessGuard : CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) : Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree => {

  const profile = inject(IDSEVService);
  const router = inject(Router);
  
  if(!profile.usuarioActivo().encontrado){
    router.navigate(['acceso']);
  }
  return true;
}
