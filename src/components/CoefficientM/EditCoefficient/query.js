const query = `
    mutation ($author: String!, $value: Float) {
        newMCoefficient (
            AUTHOR: $author
            VALUE: $value
        )
    }
`;

export default query;
