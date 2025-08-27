import { createFeatureSelector, createSelector } from '@ngrx/store';

import { UbigeoState } from './ubigeo.state';

export const selectUbigeoState = createFeatureSelector<UbigeoState>('ubigeos');

export const selectUbigeo = createSelector(
  selectUbigeoState,
  (state) => state.ubigeo
);
