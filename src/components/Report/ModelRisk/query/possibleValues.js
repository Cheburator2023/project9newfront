const query = `
    query($artefactId: Int!) {
        possibleValues(ARTEFACT_ID: $artefactId) {
            ARTEFACT_VALUE
            ARTEFACT_VALUE_ID
        }
    }
`;

export default query;
