import { gql } from '@apollo/client';

const UPDATE_USAGE_CONFIRMATION = gql`
  mutation ($model_id: String, $data: [InputUsageConfirmation] ) {
    updateModelUsageConfirmation (
      MODEL_ID: $model_id,
      DATA: $data
    )
  }
`;

export { UPDATE_USAGE_CONFIRMATION };
