import { gql } from '@apollo/client';

const GET_RISK_SCALE = gql`
  query ($id: Int!) {
    riskScale(ROOT_RISK_SCALE_ID: $id) {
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
        IS_REQUIRED_FLG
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

      MODELS {
        MODEL_ALIAS
        MODEL_NAME
        MODEL_ID
        MODEL_DESC
        CREATE_DATE {
          dateFormatted
          timestampt
        }
        ROOT_MODEL_ID
        MODEL_VERSION
        STATUS
        CLASSIFICATORS {
          ARTEFACT_ID
          ARTEFACT_LABEL
          ARTEFACT_TECH_LABEL
          ARTEFACT_DESC

          BUSINESS_GROUP_LABEL

          ARTEFACT_TYPE_DESC
          IS_MAIN_INFO_FLG
          BPMN_NAME

          EFFECTIVE_FROM {
            dateFormatted
            timestampt
          }

          VALUES {
            ARTEFACT_VALUE
            ARTEFACT_STRING_VALUE
            ARTEFACT_VALUE_ID
          }
        }
      }
    }
  }
`;

const GET_POSSIBLE_VALUES = gql`
  query ($id: Int!) {
    possibleValues(ARTEFACT_ID: $id) {
      ARTEFACT_VALUE
      ARTEFACT_VALUE_LABEL
      ARTEFACT_VALUE_ID
    }
  }
`;

export { GET_RISK_SCALE, GET_POSSIBLE_VALUES };
