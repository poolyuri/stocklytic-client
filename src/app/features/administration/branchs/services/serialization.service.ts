import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from "@angular/common/http";

import { TokenService } from '@core';

import { ISerialization, Serialization } from '../models/serialization.model';

@Injectable({
  providedIn: 'root'
})
export class SerializationService {
  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);


  public get guidCompany(): string {
    return this.tokenService.get().guidCompany;
  }

  private get headers(): HttpHeaders {
    return new HttpHeaders({
			'Content-Type': 'application/json'
    });
  }

  getAll(guidBranch: string) {
    return this.http.get<{ isSuccess: boolean; listEntity: Serialization[] }>(`/serializations/${this.guidCompany}/${guidBranch}`);
  }

  getById(guidBranch: string, idSerialization: number) {
    return this.http.get<{ isSuccess: boolean; entity: Serialization }>(`/serializations/${this.guidCompany}/${guidBranch}/${idSerialization}`);
  }

  update(serialization: Serialization) {
    return this.http.put<{ isSuccess: boolean; message: string }>(`/serializations`, serialization);
  }

  delete(serialization: ISerialization) {
    const options = { headers: this.headers, body: serialization };

    return this.http.delete<{ isSuccess: boolean; message: string }>(`/serializations`, options);
  }
}
