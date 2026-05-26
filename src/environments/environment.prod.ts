export const environment = {
  production: true,
  msalConfig : {
    clientId    : '', // Valor que provee OPT al solicitar creación de App Azure
    redirectUri : '', // Valor que provee OPT al solicitar creación de App Azure
    authority   : 'https://login.microsoftonline.com/dd11a536-5f3d-4ff7-a65c-5db5854a984a'
  },
  apis:{
    idsevmsal   : 'https://msvc.sev.gob.mx/idsev/msal-support/api',
    msalPhoto   : 'https://graph.microsoft.com/v1.0/me/photo/$value',
    perfil      : 'https://msvc.sev.gob.mx/idsev/perfil/api',
    entidades   : 'https://msvc.sev.gob.mx/catalogos/entidad/api'
  },

  apiUrl: 'http://localhost:9000'
  
};
