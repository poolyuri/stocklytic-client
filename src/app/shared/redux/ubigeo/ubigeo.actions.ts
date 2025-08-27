import { createAction, props } from '@ngrx/store';

import { Department } from './../../models/ubigeo.model';

export enum types {
  LOAD_UBIGEO = '[Ubigeo] Load Ubigeo',
  LOAD_UBIGEO_SUCCESS = '[Ubigeo] Load Ubigeo Success'
}

/****************************************
 * GET all Ubigeo
 ****************************************/
export const loadUbigeo = createAction(
  types.LOAD_UBIGEO
);

export const loadUbigeoSuccess = createAction(
  types.LOAD_UBIGEO_SUCCESS,
  props<{ department: Department[] }>()
);