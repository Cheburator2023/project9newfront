const query = `
    mutation( $assignee: String, $newAssignee: InputAssignee, $id: String!) {
        taskAssigned(
            assignee: $assignee, 
            newAssignee: $newAssignee, 
            TASK_ID: $id
        )
    }
`;

export default query;
