import { ApolloClient, InMemoryCache, HttpLink, ApolloLink, from } from '@apollo/client'
import { ErrorLink, onError } from '@apollo/client/link/error'

import { checkForUserPermissions, getAuthorizationHeader } from './helpers'

export const getApolloClient = (token, uri, keycloak, userPermissions) => {
  const authMiddleware = new ApolloLink((operation, forward) => {
    operation.setContext(({ headers = {} }) => ({
      headers: {
        ...headers,
        authorization: getAuthorizationHeader(token),
      },
    }))

    return forward(operation)
  })

  // Middleware to verify user permissions
  const permissionsMiddleware = new ApolloLink((operation, forward) => {
    const queryBody = operation.query.loc?.source.body

    if (!queryBody) {
      throw new Error('Failed to retrieve query body')
    }

    checkForUserPermissions(queryBody.toString(), userPermissions)

    return forward(operation)
  })

  const logoutLink = onError(({ networkError }) => {
    if (networkError && networkError.statusCode === 401) {
      keycloak.logout()
    }
  })

  const httpLink = new HttpLink({ uri })

  return new ApolloClient({
    cache: new InMemoryCache(),
    link: from([
      authMiddleware,
      // permissionsMiddleware,
      logoutLink,
      httpLink,
    ]),
  })
}
