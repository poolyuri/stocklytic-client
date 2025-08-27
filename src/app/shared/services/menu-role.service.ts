import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

import { Menu } from '../models/menu.model';
import { MenuRole } from '../models/menu-role.model';
import { TokenService } from '@core';

@Injectable({
  providedIn: 'root',
})
export class MenuRoleService {
  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);

  private get idCompany(): number {
    return this.tokenService.get().idCompany;
  }

  public getMenuByUser(idCompany: number, idUser: number) {
    return this.http
      .get<{ isSuccess: boolean; listEntity: Menu[] }>(
        `/menuroles/${idCompany}/getmenubyuser/${idUser}`
      )
      .pipe(map((res) => res));
  }

  public getMenuByRole(idRole: number) {
    return this.http
      .get<{ isSuccess: boolean; listEntity: MenuRole[] }>(
        `/menuroles/${this.idCompany}/getmenubyrole/${idRole}`
      )
      .pipe(map((res) => res));
  }

  public upSert(menuRoles: MenuRole[]) {
    return this.http.post(`/menuroles`, { menuRoles: menuRoles });
  }
}
