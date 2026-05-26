// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,

  apiUrl: 'http://localhost:9000',
  msalConfig : {
    // :8100
    clientId    : '88925cd9-391e-4d1f-8fba-767657b47095',
    redirectUri : 'https://sevdev001.sev.gob.mx:8100',
    

    // :8101
    // clientId    : '88...',
    // redirectUri : 'https://sevdev001.sev.gob.mx:8101',

    // :8102
    // clientId    : '88...',
    // redirectUri : 'https://sevdev001.sev.gob.mx:8102',
    authority   : 'https://login.microsoftonline.com/dd11a536-5f3d-4ff7-a65c-5db5854a984a'
  },
  apis:{
    idsevmsal   : 'https://msvc.sev.gob.mx/idsev/msal-support/api',
    msalPhoto   : 'https://graph.microsoft.com/v1.0/me/photo/$value',
    perfil      : 'https://msvc.sev.gob.mx/idsev/perfil/api',
    entidades   : ''
  },

  
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
