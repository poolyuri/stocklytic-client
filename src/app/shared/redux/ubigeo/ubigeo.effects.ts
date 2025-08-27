import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { UbigeoService } from '@shared/services/ubigeo.service';
import { map, mergeMap } from 'rxjs';

import * as UbigeoActions from './ubigeo.actions';

@Injectable()
export class UbigeoEffects {
  private readonly actions$ = inject(Actions);
  private readonly ubigeoService = inject(UbigeoService);

  loadUbigeo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UbigeoActions.loadUbigeo),
      mergeMap(() =>
        this.ubigeoService.getUbigeo().pipe(
          map(department => UbigeoActions.loadUbigeoSuccess({ department }))
        )
      )
    )
  );
}
