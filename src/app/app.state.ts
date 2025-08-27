import { 
  GrouperEffects, grouperReducer, 
  ProfileEffects, profileReducer,
  UserEffects, userReducer
} from '@features';
import { UbigeoEffects, ubigeoReducer } from '@shared';

const appReducers = {
  groupers: grouperReducer,
  profiles: profileReducer,
  users: userReducer,
  ubigeos: ubigeoReducer
};

export const appState = appReducers;
export const effectsProviders = [
  GrouperEffects,
  ProfileEffects,
  UserEffects,
  UbigeoEffects
];
