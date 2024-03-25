const query = `
    mutation (
        $MODEL_NAME: String,
        $MODEL_DESC: String,
        $PARENT_MODEL_ID: String,
        $business_customer: String,
        $MIPM: String!,
        $ARTEFACTS: [InputArtefact]
    ) {
        newCard(
            MODEL_NAME: $MODEL_NAME,
            MODEL_DESC: $MODEL_DESC,
            PARENT_MODEL_ID: $PARENT_MODEL_ID,
            business_customer: $business_customer,
            MIPM: $MIPM,
            ARTEFACTS: $ARTEFACTS
        ){
            ROOT_MODEL_ID
            MODEL_VERSION
        }
    }
`;

module.exports = query;
