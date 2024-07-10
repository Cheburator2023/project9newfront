import { gql } from '@apollo/client';

const UPDATE_ALLOCATION_USAGE = gql`
  mutation ($model_id: String, $data: [InputAllocationUsage] ) {
    updateAllocationUsage (
      MODEL_ID: $model_id,
      DATA: $data
    )
  }
`;

export { UPDATE_ALLOCATION_USAGE };
