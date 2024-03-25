const query = `
    query {
        status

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
