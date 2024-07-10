import { gql } from '@apollo/client';

const GET_ALLOCATIONS = gql`
  query ($model_id: String!) {
    allocations {
      ALLOCATION_ID
      ALLOCATION_NAME
    }

    allocationUsage (model_id: $model_id) {
      USAGE_ID
      ALLOCATION_ID
      PERCENTAGE
      COMMENT
    }
  }
`;

const GET_ALLOCATION_USAGE_HIST = gql`
  query ($usage_id: Int!, $field: String!) {
    allocationUsageHist (usage_id: $usage_id, field: $field) {
      USAGE_ID
      FIELD
      VALUE
      CREATOR_FULL_NAME
      EFFECTIVE_FROM
    }
  }
`;


export { GET_ALLOCATIONS, GET_ALLOCATION_USAGE_HIST };
