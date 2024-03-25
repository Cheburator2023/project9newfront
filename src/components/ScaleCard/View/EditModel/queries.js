import { gql } from '@apollo/client';

const GET_CARDS = gql`
  query {
    cards(type: "initialization", active: true) {
      MODEL_ALIAS
      MODEL_NAME
      MODEL_ID
    }
  }
`;

export { GET_CARDS };
