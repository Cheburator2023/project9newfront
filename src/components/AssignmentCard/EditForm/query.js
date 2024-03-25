const query = `
    query($taskId: String!) {
        inputArtefacts (TASK_ID: $taskId) {
            ARTEFACT_ID
            ARTEFACT_TECH_LABEL
            ARTEFACT_LABEL
            ARTEFACT_DESC
            ARTEFACT_HINT
            ARTEFACT_TYPE_DESC

            IS_REQUIRED_FLG
            IS_CLASS_FLG
            IS_MULTI_FILL_FLG

            VALUES {
                ARTEFACT_VALUE
                ARTEFACT_VALUE_ID
                ARTEFACT_PARENT_VALUE_ID
            }
        }
        cards {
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

export default query;
