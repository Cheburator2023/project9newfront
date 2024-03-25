const query = `
    query($groups: [String]) {
        users (groups: $groups) {
            id
            username
            firstName
            lastName
            group
        }
    }
`;

export default query;
