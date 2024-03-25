import { gql } from '@apollo/client';

const REMOVE_MODEL = gql`
  mutation ($id: String!) {
    removeModel(MODEL_ID: $id)
  }
`;

const CANCEL_MODEL = gql`
  mutation ($id: String!) {
    cancelModel(MODEL_ID: $id)
  }
`;

export { REMOVE_MODEL, CANCEL_MODEL };
