import { useKeycloak } from '@react-keycloak/web'

const IS_DEV = process.env.NODE_ENV === 'development'

const useKeycloakClientDev = () => ({})

const useKeycloakProd = () => {
  const keycloak = useKeycloak()
  return keycloak
}

export const useKeycloakClient = IS_DEV ? useKeycloakClientDev  : useKeycloakProd



