const query = `
    query($groups: [String]) {
        users (groups: $groups, db: true) {
            id
            username
            firstName
            lastName
            group
        }
    }
`;

export default query;
