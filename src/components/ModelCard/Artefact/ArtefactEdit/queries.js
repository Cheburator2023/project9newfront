import { gql } from '@apollo/client';

const GET_POSSIBLE_VALUES = gql`
  query ($id: Int!) {
    possibleValues(ARTEFACT_ID: $id) {
      ARTEFACT_VALUE
      ARTEFACT_VALUE_LABEL
      ARTEFACT_VALUE_ID
    }
  }
`;

export { GET_POSSIBLE_VALUES };
