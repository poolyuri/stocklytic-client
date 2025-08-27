import { Department } from '../../models/ubigeo.model';

export interface UbigeoState {
  ubigeo: Department[],
  done: boolean,
  message: string,
  action: string
}

export const initialState: UbigeoState = {
  ubigeo: [],
  done: false,
  message: '',
  action: ''
}
