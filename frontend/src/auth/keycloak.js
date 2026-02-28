import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: 'http://localhost:8180',
  realm: 'skeleton',
  clientId: 'skeleton-app',
});

export default keycloak;
