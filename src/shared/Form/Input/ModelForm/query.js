const query = `
    query {
        cards (type: "initialization", active: true) {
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
`;

export default query;
