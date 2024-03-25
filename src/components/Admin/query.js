const query = `
    query {
        artefacts {
            TYPES {
                ARTEFACT_TYPE_ID
                ARTEFACT_TYPE_DESC
            }
            ARTEFACTS {
                ARTEFACT_ID
                ARTEFACT_TECH_LABEL
                ARTEFACT_LABEL
                ARTEFACT_DESC
                IS_MAIN_INFO_FLG
                IS_CLASS_FLG
                IS_EDIT_FLG
                ARTEFACT_TYPE_ID
                ARTEFACT_TYPE_DESC
                TASK_NAME
                BPMN_NAME
                VALUES {
                    ARTEFACT_VALUE_ID
                    ARTEFACT_PARENT_VALUE_ID
                    ARTEFACT_ID
                    ARTEFACT_VALUE
                    IS_ACTIVE_FLG
                }
            }
        }
    }
`;

export default query;
