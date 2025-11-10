import { GraphQLClient } from 'graphql-request'
import React, { createContext, useContext } from 'react'
import { useCookies } from 'react-cookie'

import { AppConfigContext } from '../../components/App/AppConfigContext'

export const Provider = createContext()

export const withFetch = (Component) => (props) =>
  <Provider.Consumer>{(context) => <Component {...props} {...context} />}</Provider.Consumer>

const ALLOWED_GROUP = 'access_during_freeze'

/**
 * Return user permissions based on the user's groups.
 *
 * @param {Object} user User data from Keycloak.
 * @returns {Object} Object with boolean properties for reading, writing and visiting SumRm.
 */
const getUserPermissions = (user) => {
  const permissions = {
    reading: true,
    writing: false,
    visitSumRm: false,
  }

  if (user.groups.includes(ALLOWED_GROUP)) {
    permissions.writing = true
    permissions.visitSumRm = true
  }

  return permissions
}

/**
 * Determine the type of GraphQL operation based on the query string.
 *
 * @param {string} graphqlQueryString The GraphQL query string.
 * @returns {string} The type of operation, either 'Query', 'Mutation', or 'Subscription'.
 * If the operation can not be identified, 'Query' is returned.
 */
function getGraphQLOperationType(graphqlQueryString) {
  const operation = graphqlQueryString.trim()?.[0]

  if (operation === 'q') {
    return 'Query'
  }
  if (operation === 'm') {
    return 'Mutation'
  }
  if (operation === 's') {
    return 'Subscription'
  }

  return 'Query'
}

const FetchProvider = (props) => {
  const { UI_BACKEND_URL } = useContext(AppConfigContext)

  const [{ token }] = useCookies(['token'])
  const Authorization = `Bearer ${token}`

  const API = `${UI_BACKEND_URL}/graphql`
  const client = new GraphQLClient(API, { headers: { Authorization } })
  const apiFetch = ({ path, body, headers, json }) =>
    fetch(`${UI_BACKEND_URL}${path}`, {
      method: 'POST',
      headers: {
        Authorization,
        ...headers,
      },
      body,
    }).then((res) => (!json ? res.json() : res))

  const graphqlFetch = ({ query, vars }) =>
    // Middleware to verify user permissions
    // TODO: Role management should work on the Shell side; this FetchProvider should be switched to Apollo hooks.
    // const operationType = getGraphQLOperationType(query.toString());
    // const userPermissions = getUserPermissions(props.user);

    // if (operationType === 'Mutation' && !userPermissions.writing) {
    //   const errMsg = 'Not enough rights to add or edit information';

    //   console.error(errMsg);
    //   throw new Error(errMsg);
    // }

    client.request(query, vars)
  return <Provider.Provider value={{ graphql: graphqlFetch, api: apiFetch }}>{props.children}</Provider.Provider>
}

export default FetchProvider
