import { gql } from '@apollo/client';

const GET_MODELS = gql`
  query ($card: String, $active: Boolean) {
    cards(type: [$card], active: $active) {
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
      AUTOML_MODEL_CUSTOMER
      AUTOML_FLG
    }
  }
`;

const GET_KEYCLOAK_USERS_BY_GROUPS = gql`
  query ($groups: [String]) {
    keycloakUsers(groups: $groups) {
      id
      username
      firstName
      lastName
      email
      group
    }
  }
`;

const GET_ARTEFACT_BY_ID = gql`
  query ($artefactId: Int!) {
    artefactById(artefactId: $artefactId) {
      ARTEFACT_ID
      ARTEFACT_TECH_LABEL
      ARTEFACT_LABEL
      ARTEFACT_DESC
      ARTEFACT_HINT
      ARTEFACT_TYPE_ID
      VALUES {
        ARTEFACT_VALUE_ID
        ARTEFACT_PARENT_VALUE_ID
        ARTEFACT_ID
        ARTEFACT_VALUE
        IS_ACTIVE_FLG
      }
    }
  }
`;

export { GET_MODELS, GET_KEYCLOAK_USERS_BY_GROUPS, GET_ARTEFACT_BY_ID };
