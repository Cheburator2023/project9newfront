import { gql } from '@apollo/client';

const GET_RISK_SCALES = gql`
  query {
    riskScales {
      ROOT_RISK_SCALE_ID
      RISK_SCALE_NAME
      RISK_SCALE_DESC
      CREATE_DATE
      UPDATE_DATE
      VERSION
      PARENT_SCALE_ID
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
      RANKS {
        ROOT_RISK_SCALE_ID
        SYS_SCALE_RANK_ID
        SCALE_RANK_ID
        SCALE_RANK_CAT
        SCALE_RANK_MIN
        SCALE_RANK_AVG
        SCALE_RANK_MAX
      }
      RELATED_MODELS {
        MODEL_ID
      }
    }
  }
`;

export { GET_RISK_SCALES };
