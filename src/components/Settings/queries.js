import { gql } from '@apollo/client';

const GET_KEYCLOAK_USERS_AND_GROUPS = gql`
  query ($groups: [String]) {
    keycloakGroups {
      id
      name
    }

    keycloakUsers(groups: $groups) {
      id
      username
      firstName
      lastName
      email
      group
    }
  }
`;

export { GET_KEYCLOAK_USERS_AND_GROUPS };
