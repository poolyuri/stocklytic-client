import { inject, Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { map } from 'rxjs/operators';

import { Department } from "../models/ubigeo.model";

@Injectable({
  providedIn: 'root'
})
export class UbigeoService {
  private readonly http = inject(HttpClient);

  getUbigeo() {
    return this.http.get<Department[]>(`assets/json/ubigeo.json`)
      .pipe(
        map(res => res)
      );
  }
}
