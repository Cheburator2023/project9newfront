/* eslint-disable no-else-return */

const getAuthorizationHeader = (token) => `Bearer ${token}`

/**
 * Gets the type of the given GraphQL query string.
 *
 * @param {string} graphqlQueryString - GraphQL query string.
 * @returns {'Query' | 'Mutation' | 'Subscription'} - Type of the given query string.
 */
function getGraphQLOperationType(graphqlQueryString) {
  const operation = graphqlQueryString.trim()?.[0]

  if (operation === 'q') {
    return 'Query'
  } else if (operation === 'm') {
    return 'Mutation'
  } else if (operation === 's') {
    return 'Subscription'
  }

  return 'Query'
}

/**
 * Checks if a user has enough rights to execute a GraphQL query.
 *
 * This function will throw an error if the user does not have the right to execute the query.
 *
 * @param {string} graphqlQueryString - GraphQL query string.
 * @param {UserPermissions} userPermissions - User permissions.
 */
function checkForUserPermissions(graphqlQueryString, userPermissions) {
  const operationType = getGraphQLOperationType(graphqlQueryString)

  // Check for user access rights to mutations.
  if (!userPermissions.writing && operationType === 'Mutation') {
    const errMsg = 'Not enough rights to add or edit information'

    console.error(errMsg)
    throw new Error(errMsg)
  }
}

export { getAuthorizationHeader, getGraphQLOperationType, checkForUserPermissions }

