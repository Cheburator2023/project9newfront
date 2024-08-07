import { gql } from '@apollo/client';

const GET_USAGE_CONFIRMATION = gql`
  query ($model_id: String!) {
    getModelUsageConfirmation(model_id: $model_id) {
      QUARTER
      CONFIRMED
      ARTIFACT_LINK
      CONFIRMATION_DATE
      CONFIRMATION_YEAR
    }
  }
`;

const GET_USAGE_CONFIRMATION_HISTORY = gql`
  query ($model_id: String!, $quarter: Int!, $effective_year: Int!) {
    getModelUsageConfirmationHistory (model_id: $model_id, quarter: $quarter, effective_year: $effective_year) {
      QUARTER
      CONFIRMED
      ARTIFACT_LINK
      EFFECTIVE_YEAR
      CREATOR_FULL_NAME
      EFFECTIVE_FROM
    }
  }
`;

export { GET_USAGE_CONFIRMATION, GET_USAGE_CONFIRMATION_HISTORY };
