const query = `
    mutation ($artefacts: [InputArtefact], $models: [String], $initialEndDate: Date, $initialEndEvent: String) {
        newAssignment (
            ARTEFACTS: $artefacts
            MODELS: $models
            END_DATE: $initialEndDate
            END_EVENT: $initialEndEvent
        )
    }
`;

export default query;
