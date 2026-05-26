import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal, Signal } from '@angular/core';
import { IDSEVResponse } from 'src/app/classes/IDSEVResponse.class';
import { SyncRequest } from 'src/app/classes/SyncRequest.class';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class IDSEVService {
  #http     =  inject(HttpClient);
  #uri      = `${environment.apis.idsevmsal}`;
  #uriPhoto = `${environment.apis.msalPhoto}`;
  #user     = signal(new IDSEVResponse());
  #photo    = signal(new Blob());
  #defaultBase64Photo = '';
  #getUserPhoto = (uri:string,token:string) => fetch(this.#uriPhoto, {headers: { Authorization: `Bearer ${token}` }}).then(res=> res.blob(), error=> null);
  #base64toBlob = (base64: string) => fetch(`${base64}`).then(res => res.blob());

  public usuarioActivo = computed(()=>{
    return {
      curp: this.#user().CURP,
      nombre: this.#user().Nombre,
      usuario: this.#user().Usuario,
      tipo: this.#user().Tipo,
      rfc: this.#user().RFC,
      encontrado: this.#user().CURP.length > 0 ? true: false,
      foto: URL.createObjectURL(this.#photo())
    }
  });
  
  constructor() { }

  async getProfile(user: string, token: string){
    const request = SyncRequest.create(IDSEVResponse);
    await request.process(
      this.#http.post<IDSEVResponse>(`${this.#uri}`,{User:user, Password: token})
    );
    this.#user.set(request.getValueOrDefault());
    return request;
  }

  async getPhoto(token: string){
    let photo = await this.#getUserPhoto(this.#uriPhoto,token);
    if(photo?.type!='image/jpeg'){
      photo = await this.#base64toBlob(this.#defaultBase64Photo);
    }
    this.#photo.set(<Blob>photo);
  }

}
