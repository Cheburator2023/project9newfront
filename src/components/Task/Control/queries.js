import { gql } from '@apollo/client';

const GET_USER_TASKS = gql`
  query {
    lead {
      users {
        id
        username
        firstName
        lastName
        groups
      }
      tasks {
        id
        name
        assignee
        created
        executionId
        processInstanceId
        USER_GROUPS
        MODEL {
          MODEL_ALIAS
          MODEL_NAME
          USERS {
            username
            lead
            role
          }
        }
      }
    }
  }
`;

export { GET_USER_TASKS };
