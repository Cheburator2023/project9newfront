const query = `
    mutation (
        $assignmentId: Int!,
        $ARTEFACT_ID: Int!,
        $ARTEFACT_VALUE_ID: BigInt,
        $ARTEFACT_STRING_VALUE: String,
        $ARTEFACT_ORIGINAL_VALUE: String
    ) {
        editAssignmentArtefact (
            ASSIGNMENT_ID: $assignmentId
            ARTEFACT_ID: $ARTEFACT_ID
            ARTEFACT_VALUE_ID: $ARTEFACT_VALUE_ID
            ARTEFACT_STRING_VALUE: $ARTEFACT_STRING_VALUE
            ARTEFACT_ORIGINAL_VALUE: $ARTEFACT_ORIGINAL_VALUE
        )
    }
`;

export default query;
