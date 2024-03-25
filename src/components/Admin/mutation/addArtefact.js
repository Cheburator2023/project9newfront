export default `
    mutation ($newArtefact: InputNewArtefact!) {
        addArtefact(artefact: $newArtefact)
    }
`;
