import keycloak from 'keycloak-js';

export const getKeycloakClient = (KEYCLOAK_URL) =>
  keycloak({
    realm: 'cym',
    url: `${KEYCLOAK_URL}/auth`,
    'ssl-required': 'none',
    clientId: 'frontend',
    'public-client': true,
    'confidential-port': 0,
  });
