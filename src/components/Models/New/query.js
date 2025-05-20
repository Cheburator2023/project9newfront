export const activeQuery = `
    query {
        cards(active: true) {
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
            CALIBRATION_MODEL
        }

        classificators {
            ARTEFACT_ID
            ARTEFACT_TECH_LABEL
            ARTEFACT_LABEL
            ARTEFACT_DESC
            ARTEFACT_HINT
            IS_CLASS_FLG
            IS_MULTI_FILL_FLG
            ARTEFACT_TYPE_DESC
            VALUES {
                ARTEFACT_VALUE_ID
                ARTEFACT_PARENT_VALUE_ID
                ARTEFACT_VALUE
            }
        }
    }
`

export const inactiveQuery = `
    query {
        cards(active: false) {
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
        }
    }
`

export default { activeQuery, inactiveQuery }
