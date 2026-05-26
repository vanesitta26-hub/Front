import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';

import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { importProvidersFrom, inject } from '@angular/core';

import { provideEchartsCore } from 'ngx-echarts';
import * as echarts from 'echarts/core';

import { PublicClientApplication } from '@azure/msal-browser';
import { MSAL_INSTANCE, MsalModule, MsalService } from '@azure/msal-angular';

import { BarChart, LineChart, PieChart } from 'echarts/charts';
import { GridComponent, LegendComponent, ToolboxComponent, TitleComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

import { environment } from './environments/environment'
import { sevPreset } from './theme/sev-theme';


export function MSALInstanceFactory(){return new PublicClientApplication({auth: environment.msalConfig});}

echarts.use([BarChart, PieChart, LineChart, GridComponent, CanvasRenderer, LegendComponent, ToolboxComponent, TitleComponent, TooltipComponent]);


bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular({mode:'ios',innerHTMLTemplatesEnabled: true}),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideAnimationsAsync(),
    providePrimeNG({
      theme:{
        preset: sevPreset,
        options: {
            darkModeSelector: false || 'none'
        }
      }
    }),
    provideHttpClient(withInterceptorsFromDi()),
    importProvidersFrom(MsalModule),
    {provide: MSAL_INSTANCE, useFactory: MSALInstanceFactory}, 
    MsalService,
    provideEchartsCore({echarts})
  ],
});
