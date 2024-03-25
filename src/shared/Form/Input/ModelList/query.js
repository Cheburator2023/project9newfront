const query = `
    query($types: [String]) {
        cards (type: $types, active: true) {
            MODEL_ALIAS
            MODEL_NAME
            MODEL_ID
        }
    }
`;

export default query;
