const query = `
    query ($card: String, $active: Boolean) {
        cards (type: [$card], active: $active) {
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

        classificators {
            ARTEFACT_ID
            ARTEFACT_TECH_LABEL
            ARTEFACT_LABEL
            ARTEFACT_DESC
            IS_CLASS_FLG
            ARTEFACT_TYPE_DESC
            VALUES {
                ARTEFACT_VALUE_ID
                ARTEFACT_PARENT_VALUE_ID
                ARTEFACT_VALUE
            }
        }
    }
`;

export default query;
