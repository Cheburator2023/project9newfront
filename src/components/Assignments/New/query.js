const query = `
    query($taskId: String!, $completeTaskId: String!) {
        inputArtefacts (TASK_ID: $taskId) {
            ARTEFACT_ID
            ARTEFACT_TECH_LABEL
            ARTEFACT_LABEL
            ARTEFACT_DESC
            ARTEFACT_HINT
            ARTEFACT_TYPE_DESC
        
            IS_REQUIRED_FLG
            IS_CLASS_FLG
            IS_MULTI_FILL_FLG

            VALUES {
                ARTEFACT_VALUE
                ARTEFACT_VALUE_ID
                ARTEFACT_PARENT_VALUE_ID
            }
        }

        completeAssignmentInputArtefacts: inputArtefacts (TASK_ID: $completeTaskId) {
            ARTEFACT_ID
            ARTEFACT_TECH_LABEL
        }
    }
`;

export default query;
