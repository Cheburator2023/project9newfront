import { createContext } from 'react';

export const AppConfigContext = createContext({
  UI_BACKEND_URL: '',
  KEYCLOAK_URL: '',
  KABVAL_URL: '',
});
