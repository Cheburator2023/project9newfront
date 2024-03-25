const query = `
    mutation ($newStatus: String!, $rootId: Int!) {
        updateStatus (
            STATUS: $newStatus,
            ROOT_ASSIGNMENT_ID: $rootId
        )
    }
`;

export default query;
