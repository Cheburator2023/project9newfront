export default ` query ($id: String!) {
    bpmn ( id: $id) {
        id
        endTime
        activity{
            id
            activityId
            activityName
            activityType
            startTime
            endTime
            taskId
            processInstanceId
            calledProcessInstanceId
        }
        diagram
    }
}
`;
