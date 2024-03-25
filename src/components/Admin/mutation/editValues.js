export default `
    mutation ($values: [InputNewArtefactValue]) {
        editArtefactValues(values: $values)
    }
`;
