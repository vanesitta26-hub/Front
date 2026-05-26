import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})

export class BrigadaService {

  constructor(
    private http: HttpClient
  ) {}

  consultarBrigadas() {

    return this.http.get(
      `${environment.apiUrl}/catalogos/brigadas`
    );

  }

  guardarBrigada(data: any) {

    return this.http.post(
      `${environment.apiUrl}/brigadas`,
      data
    );

  }

}