const query = `
    query($search: String, $first: Int, $max: Int) {
        users(search: $search, first: $first, max: $max) {
            id
            username
            firstName
            lastName
            group
        }
    }
`;

export default query;
