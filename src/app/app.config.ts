import {
  ApplicationConfig,
  inject,
  provideAppInitializer
} from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MAT_CARD_CONFIG } from '@angular/material/card';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import {
  MAT_MOMENT_DATE_ADAPTER_OPTIONS,
  provideMomentDateAdapter,
} from '@angular/material-moment-adapter';

import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';

import { routes } from './app.routes';
import { appState, effectsProviders } from './app.state';
import {
  StartupService,
  defaultInterceptor,
  apiInterceptor,
  baseUrlInterceptor,
  loggingInterceptor,
  BASE_URL
} from '@core';
import 'moment/locale/es';

import { environment } from './../environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: BASE_URL, useValue: environment.base_url },
    provideAppInitializer(() => inject(StartupService).load()),
    provideAnimationsAsync(),
    provideHttpClient(
      withInterceptors([
        defaultInterceptor,
        apiInterceptor,
        baseUrlInterceptor,
        loggingInterceptor,
      ])
    ),
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      }),
      withComponentInputBinding()
    ),
    // redux store and effects
    provideStore(appState),
    provideEffects(effectsProviders),
    // Provide the default Material Card configuration
    {
      provide: MAT_CARD_CONFIG,
      useValue: {
        appearance: 'outlined',
      },
    },
    // Configuration with Moment Spanish from DatePicker
    {
      provide: MAT_DATE_LOCALE,
      useFactory: () => 'es-ES',
    },
    {
      provide: MAT_MOMENT_DATE_ADAPTER_OPTIONS,
      useValue: { useUtc: false },
    },
    provideMomentDateAdapter({
      parse: {
        dateInput: 'l',
      },
      display: {
        dateInput: 'l',
        dateA11yLabel: 'LL',
        monthYearLabel: 'DD MMM YYYY',
        monthYearA11yLabel: 'MMMM YYYY',
        monthLabel: 'DD',
      },
    }),
    // Configuration for paginator in Spanish
    {
      provide: MatPaginatorIntl,
      useFactory: () => {
        const paginatorIntl = new MatPaginatorIntl();
        paginatorIntl.itemsPerPageLabel = "Elementos por página";
        paginatorIntl.nextPageLabel = "Página siguiente";
        paginatorIntl.previousPageLabel = "Página anterior";
        paginatorIntl.firstPageLabel = "Primera página";
        paginatorIntl.lastPageLabel = "Última página";
        paginatorIntl.getRangeLabel = (page: number, pageSize: number, length: number) => {
          const start = page * pageSize + 1;
          const end = Math.min(start + pageSize - 1, length);
          return `${start} - ${end} de ${length}`;
        };
        return paginatorIntl;
      },
    }
  ],
};
