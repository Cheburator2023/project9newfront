import { gql } from '@apollo/client';

const GET_RISK_SCALES = gql`
  query {
    riskScales {
      ROOT_RISK_SCALE_ID
      RISK_SCALE_NAME
      RISK_SCALE_DESC
      CREATE_DATE
      UPDATE_DATE
      RISK_SCALE_IS_ACTIVE_FLG
      ARTEFACTS {
        ARTEFACT_ID
        ARTEFACT_TECH_LABEL
        ARTEFACT_LABEL
        ARTEFACT_TYPE_DESC
        VALUES {
          ARTEFACT_VALUE
          ARTEFACT_STRING_VALUE
          ARTEFACT_VALUE_ID
        }
      }
    }
  }
`;

export { GET_RISK_SCALES };
