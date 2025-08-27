import { createReducer, on } from '@ngrx/store';

import { initialState } from './ubigeo.state';
import * as UbigeoActions from './ubigeo.actions';
import { types } from './ubigeo.actions';

export const ubigeoReducer = createReducer(
  initialState,
  on(UbigeoActions.loadUbigeo, (state) => ({
    ...state,
    done: false,
    action: types.LOAD_UBIGEO
  })),
  on(UbigeoActions.loadUbigeoSuccess, (state, { department }) => ({
    ...state,
    ubigeo: department,
    done: true,
    action: types.LOAD_UBIGEO_SUCCESS,
  }))
);