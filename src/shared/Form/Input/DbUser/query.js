const query = `
    query($search: String, $first: Int, $max: Int, $groups: [String]) {
        users(search: $search, first: $first, max: $max, groups: $groups, db: true) {
            id
            username
            firstName
            lastName
            group
        }
    }
`;

export default query;
