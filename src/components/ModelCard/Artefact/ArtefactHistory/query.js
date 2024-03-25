export default `
    query($model: String!, $artefact: BigInt!) {
        artefactHistory(MODEL_ID: $model, ARTEFACT_ID: $artefact){
            ARTEFACT_ID
            ARTEFACT_LABEL
            EFFECTIVE_FROM {
                dateFormatted
                timestampt
            }
            EFFECTIVE_TO
            ARTEFACT_VALUE
            ARTEFACT_STRING_VALUE
        }
    }
`;
