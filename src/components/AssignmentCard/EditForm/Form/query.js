const query = `
    mutation ($artefacts: [InputArtefact], $models: [String], $rootId: Int!) {
        editAssignment (
            ARTEFACTS: $artefacts,
            MODELS: $models
            ROOT_ASSIGNMENT_ID: $rootId
        )
    }
`;

export default query;
