import React, { createContext, useContext } from 'react'

// Create the Keycloak context
const KeycloakContext = createContext(null)

// Keycloak provider component
export const KeycloakProvider = ({ children, keycloak }) => (
  <KeycloakContext.Provider value={keycloak}>
    {children}
  </KeycloakContext.Provider>
)

// Custom hook to use Keycloak context
export const useKeycloak = () => {
  const context = useContext(KeycloakContext)
  
  if (context === undefined) {
    throw new Error('useKeycloak must be used within a KeycloakProvider')
  }
  
  return context
}

export default KeycloakContext