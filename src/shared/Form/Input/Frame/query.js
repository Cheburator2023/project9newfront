const query = `
    query ($id: String!) {
        frameForm(id: $id) {
            ARTEFACT_ID
            ARTEFACT_DESC
            ARTEFACT_LABEL
            ARTEFACT_TYPE_DESC
            ARTEFACT_TECH_LABEL
            ARTEFACT_HINT
            ARTEFACT_CONTEXT
            ARTEFACT_IO_TYPE
            ARTEFACT_REGULAR_EXPRESSION
            IS_REQUIRED_FLG
            IS_CLASS_FLG
            IS_MULTI_FILL_FLG
            
            IS_DEFAULT_VALUE_FLG
            ARTEFACT_DEFAULT_VALUE

            VALUES {
                ARTEFACT_VALUE
                ARTEFACT_VALUE_ID
                ARTEFACT_VALUE_LABEL
                ARTEFACT_PARENT_VALUE_ID
            }
        }
    }
`;

export default query;
