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
        }
    }
`;

export default query;
