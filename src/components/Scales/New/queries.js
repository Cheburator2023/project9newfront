import { gql } from '@apollo/client';

const GET_RISK_SCALE_INPUT_ARTEFACTS = gql`
  query {
    riskScaleInputArtefacts {
      ARTEFACT_ID
      ARTEFACT_LABEL
      ARTEFACT_TECH_LABEL
      ARTEFACT_DESC
      ARTEFACT_HINT
      IS_REQUIRED_FLG
      ARTEFACT_TYPE_DESC
      VALUES {
        ARTEFACT_VALUE
        ARTEFACT_VALUE_ID
      }
    }
  }
`;

export { GET_RISK_SCALE_INPUT_ARTEFACTS };
