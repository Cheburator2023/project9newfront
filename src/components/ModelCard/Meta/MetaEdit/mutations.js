import { gql } from '@apollo/client';

const UPDATE_META_INFO = gql`
  mutation ($MODEL_ID: String!, $MODEL_NAME: String, $MODEL_DESC: String) {
    updateMetaInfo(MODEL_ID: $MODEL_ID, MODEL_NAME: $MODEL_NAME, MODEL_DESC: $MODEL_DESC)
  }
`;

export { UPDATE_META_INFO };
