const query = `
    mutation ($id: String!, $v: [InputArtefact] ) {
        taskComplete (
            id: $id, 
            ARTEFACTS: $v
        )
    }
`;

export default query;
