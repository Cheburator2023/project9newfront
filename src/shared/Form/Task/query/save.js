const query = `
    mutation ($id: String!, $v: [InputArtefact] ) {
        taskSave (
            id: $id, 
            ARTEFACTS: $v
        )
    }
`;

export default query;
