import { GraphQLClient, RequestDocument, Variables } from 'graphql-request'

import { checkForUserPermissions, getAuthorizationHeader, getGraphQLOperationType } from './helpers'

export const getGraphQLClient = (token, uri, keycloak, userPermissions) => {
  const graphQLClient = new GraphQLClient(uri, {
    headers: { Authorization: getAuthorizationHeader(token) },
  })

  return (document, variables, requestHeaders) =>
    // Verify user permissions
    // checkForUserPermissions(document.toString(), userPermissions);

    graphQLClient
      .request(document, variables, requestHeaders)
      .then((res) => {
        if (res.status === 401) {
          keycloak.logout()
        }
        return res
      })
      .catch((e) => {
        if (e.response && [401, 403].includes(e.response.status)) {
          keycloak.logout()
        }
        if (e.response.errors[0].extensions.exception.status === 401) {
          keycloak.logout()
          keycloak.login()
        }
      })
}
