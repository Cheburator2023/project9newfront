import { gql } from '@apollo/client';

const GET_TASKS = gql`
  query {
    tasks {
      id
      name
      assignee
      created
      executionId
      processInstanceId
      MODEL {
        MODEL_ALIAS
        MODEL_NAME
        MODEL_ID
      }
    }
  }
`;

export { GET_TASKS };
