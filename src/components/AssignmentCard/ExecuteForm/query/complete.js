const query = `
    mutation ($status: String!, $rootId: Int!) {
        updateStatus (
            STATUS: $status,
            ROOT_ASSIGNMENT_ID: $rootId
        )
    }
`;

export default query;
