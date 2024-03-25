const query = `
    query($artefactId: Int!) {
        filledArtefact(ARTEFACT_ID: $artefactId)
    }
`;

export default query;
