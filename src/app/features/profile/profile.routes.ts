import { Routes } from '@angular/router';

import { Settings } from './settings/settings';
import { General } from './general/components/general';

export const routes: Routes = [
  { path: 'general', component: General, data: { animation: 'general' } },
  { path: 'settings', component: Settings, data: { animation: 'settings' } },
];
