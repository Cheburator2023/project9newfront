export default `
    query ($id: String!, $modelId: String!) {
        task(id: $id, modelId: $modelId) {
            id
            name
            assignee
            created
            endTime
            executionId
            processInstanceId

            TASK_ID
            TASK_NAME
            TASK_DESC

            MODEL{
                MODEL_ID
                MODEL_ALIAS
                MODEL_NAME
                MODEL_DESC
                ROOT_MODEL_ID
                MODEL_VERSION
            }
            ARTEFACTS{
                ARTEFACT_ID
                ARTEFACT_DESC
                ARTEFACT_LABEL
                ARTEFACT_TYPE_DESC
                ARTEFACT_TECH_LABEL
                ARTEFACT_HINT
                ARTEFACT_CONTEXT
                ARTEFACT_IO_TYPE
                ARTEFACT_REGULAR_EXPRESSION
                IS_REQUIRED_FLG
                IS_CLASS_FLG
                IS_MULTI_FILL_FLG

                IS_DEFAULT_VALUE_FLG
                ARTEFACT_DEFAULT_VALUE

                VALUES {
                    ARTEFACT_VALUE
                    ARTEFACT_VALUE_ID
                    ARTEFACT_VALUE_LABEL
                    ARTEFACT_PARENT_VALUE_ID
                }
                CURRENT_VALUES {
                    ARTEFACT_VALUE_ID
                    ARTEFACT_STRING_VALUE
                    ARTEFACT_ORIGINAL_VALUE
                }
            }
            operations {
                complete {
                    id
                    modelId
                    createDate {
                        timestampt
                        dateFormatted
                    }
                    task {
                        id
                        name
                    }
                    userName
                }
                rollback {
                    id
                    modelId
                    createDate{
                        timestampt
                        dateFormatted
                    }
                    taskTo {
                        id
                        name
                    }
                    taskFrom {
                        id
                        name
                    }
                    userName
                }
            }
        }
    }
`;
