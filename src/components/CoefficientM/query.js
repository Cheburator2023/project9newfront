const query = `
    query {
        MCoefficients {
            AUTHOR
            VALUE
            EFFECTIVE_FROM {
                dateFormatted
                timestampt
            }
        }
    }
`;
export default query;
