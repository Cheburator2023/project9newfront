const query = `
    query($types: [String]) {
        cards (type: $types, active: true) {
            MODEL_ALIAS
            MODEL_NAME
            MODEL_ID

            ARTEFACTS {
                ARTEFACT_ID
                ARTEFACT_TECH_LABEL

                VALUES {
                    ARTEFACT_VALUE
                    ARTEFACT_VALUE_ID
                    ARTEFACT_STRING_VALUE
                }
            }
        }
    }
`;

export default query;
