const tasksRollbackOperations = `
    query ($modelId: String!) {
        tasksOperations (modelId: $modelId) {
            complete {
                id
                modelId
                createDate {
                    timestampt
                    dateFormatted
                }
                operationType
                userName
                task {
                    id
                    name
                }
            }
            rollback {
                id
                modelId
                createDate {
                    timestampt
                    dateFormatted
                }
                operationType
                userName
                taskTo {
                    id
                    name
                }
                taskFrom {
                    id
                    name
                }
            }

        }
    }
`;

export default tasksRollbackOperations;
