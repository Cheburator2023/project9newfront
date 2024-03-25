const query = (type) => `
    query {
        stats (type: "${type}") {
            VALUE
            LABEL
        }
    }
`;

export default query;
