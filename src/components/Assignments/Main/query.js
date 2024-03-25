const query = `
    query($taskId: String!) {
        rootAssignments {
            ID
            STATUS
            CREATE_DATE
            EFFECTIVE_FROM {
                timestampt
                dateFormatted
            }
            EFFECTIVE_TO
            END_DATE
            END_EVENT
            ASSIGNMENTS {
                ID
                ROOT_ASSIGNMENT_ID
                CREATE_DATE
                EFFECTIVE_FROM
                EFFECTIVE_TO
                ARTEFACTS {
                    ARTEFACT_ID
                    ARTEFACT_TECH_LABEL
                    ARTEFACT_LABEL
                    ARTEFACT_DESC
                    ARTEFACT_TYPE_ID
                    ARTEFACT_TYPE_DESC

                    BPMN_NAME

                    BUSINESS_GROUP_LABEL
                    IS_REQUIRED_FLG
                    IS_MAIN_INFO_FLG
                    IS_CLASS_FLG
                    IS_MULTI_FILL_FLG

                    EFFECTIVE_FROM {
                        timestampt
                        dateFormatted
                    }
                    EFFECTIVE_TO

                    VALUES {
                        ARTEFACT_VALUE
                        ARTEFACT_VALUE_ID
                        ARTEFACT_VALUE_LABEL
                        ARTEFACT_STRING_VALUE
                        ARTEFACT_ORIGINAL_VALUE
                        ARTEFACT_PARENT_VALUE_ID
                    }
                }
            }
            MODELS {
                ROOT_MODEL_ID
                MODEL_ALIAS
                MODEL_ID
                BPMN_INSTANCE_ID
                PARENT_MODEL_ID
                MODEL_NAME
                MODEL_DESC
                MODEL_VERSION
                CREATE_DATE {
                    dateFormatted
                    timestampt
                }
                UPDATE_DATE
                UPDATE_AUTHOR
                MODELS_IS_ACTIVE_FLG
                TYPE
            }
        }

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
    }
`;

export default query;
