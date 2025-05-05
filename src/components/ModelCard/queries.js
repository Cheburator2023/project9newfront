import { gql } from '@apollo/client';

const GET_MODEL = gql`
  query ($id: BigInt!, $version: BigInt!, $card: [String]) {
    card(ROOT_MODEL_ID: $id, MODEL_VERSION: $version, type: $card) {
      MODEL_ID
      ROOT_MODEL_ID
      BPMN_INSTANCE_ID
      MODEL_NAME
      MODEL_DESC
      MODEL_CREATOR
      MODEL_ALIAS
      MODEL_VERSION
      VERSIONS
      STATUS
      BUSINESS_STATUS
      GENERAL_MODEL_ID
      MODEL_REPO_IS_CREATED
      CREATE_DATE {
        dateFormatted
        timestampt
      }
      UPDATE_DATE
      MODELS_IS_ACTIVE_FLG
      PARENT_MODEL_ID
      MIPM_VALUE
      DEPARTMENT_VALUE
      BUSINESS_CUSTOMER_DEPARTAMENT
      DEPLOYMENT_ID
      AUTOML_MODEL_CUSTOMER
      AUTOML_FLG
      INSTANCES {
        CREATE_DTTM
        EFFECTIVE_TO
        BPMN_KEY_DESC
        BPMN_INSTANCE_ID
      }
      CLASSIFICATORS {
        ARTEFACT_ID
        ARTEFACT_LABEL
        VALUES {
          ARTEFACT_VALUE
          ARTEFACT_VALUE_ID
        }
      }
      ARTEFACTS {
        ARTEFACT_ID
        ARTEFACT_LABEL
        ARTEFACT_TECH_LABEL
        ARTEFACT_DESC
        BUSINESS_GROUP_LABEL
        ARTEFACT_TYPE_DESC
        IS_MAIN_INFO_FLG
        BPMN_NAME
        IS_EDIT_FLG
        EFFECTIVE_FROM {
          dateFormatted
          timestampt
        }
        VALUES {
          ARTEFACT_VALUE
          ARTEFACT_STRING_VALUE
          ARTEFACT_ORIGINAL_VALUE
          ARTEFACT_VALUE_ID
        }
      }
      TASKS {
        id
        name
        assignee
        created
        executionId
        processInstanceId
        USER_GROUPS
        TASK_ID
        TASK_NAME
        TASK_DESC
      }
      USERS {
        username
        lead
        role
      }
      RISK_SCALE {
        ROOT_RISK_SCALE_ID
        RISK_SCALE_NAME
      }
      ASSIGNMENTS {
        ID
        STATUS
        CREATE_DATE
        EFFECTIVE_FROM {
          dateFormatted
          timestampt
        }
        EFFECTIVE_TO
        END_DATE
        END_EVENT
        ASSIGNMENTS {
          ID
          ROOT_ASSIGNMENT_ID
          CREATE_DATE
          EFFECTIVE_FROM
          EFFECTIVE_TO
          ARTEFACTS {
            ARTEFACT_ID
            ARTEFACT_TECH_LABEL
            ARTEFACT_LABEL
            ARTEFACT_DESC
            ARTEFACT_TYPE_ID
            ARTEFACT_TYPE_DESC
            BPMN_NAME
            BUSINESS_GROUP_LABEL
            IS_REQUIRED_FLG
            IS_MAIN_INFO_FLG
            IS_CLASS_FLG
            IS_MULTI_FILL_FLG
            EFFECTIVE_FROM {
              dateFormatted
              timestampt
            }
            EFFECTIVE_TO
            VALUES {
              ARTEFACT_VALUE
              ARTEFACT_VALUE_ID
              ARTEFACT_VALUE_LABEL
              ARTEFACT_STRING_VALUE
              ARTEFACT_ORIGINAL_VALUE
              ARTEFACT_PARENT_VALUE_ID
            }
          }
        }
        MODELS {
          ROOT_MODEL_ID
          MODEL_ALIAS
          MODEL_ID
          BPMN_INSTANCE_ID
          PARENT_MODEL_ID
          MODEL_NAME
          MODEL_DESC
          MODEL_VERSION
          CREATE_DATE {
            dateFormatted
            timestampt
          }
          UPDATE_DATE
          UPDATE_AUTHOR
          MODELS_IS_ACTIVE_FLG
          TYPE
        }
      }
    }
  }
`;

const GET_TASK_ARTEFACTS = gql`
  query ($taskId: String!) {
    inputArtefacts(TASK_ID: $taskId) {
      ARTEFACT_ID
      ARTEFACT_TECH_LABEL
      ARTEFACT_LABEL
      ARTEFACT_DESC
      ARTEFACT_HINT
      ARTEFACT_TYPE_DESC

      IS_MAIN_INFO_FLG
      IS_REQUIRED_FLG
      IS_CLASS_FLG
      IS_MULTI_FILL_FLG

      VALUES {
        ARTEFACT_VALUE
        ARTEFACT_VALUE_ID
        ARTEFACT_PARENT_VALUE_ID
      }
    }
  }
`;

export { GET_MODEL, GET_TASK_ARTEFACTS };
