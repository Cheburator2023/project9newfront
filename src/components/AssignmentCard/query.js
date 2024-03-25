const query = `
    query($rootAssignmentId: Int!) {
        rootAssignment (ROOT_ASSIGNMENT_ID: $rootAssignmentId) {
            ID
            STATUS
            CREATE_DATE
            END_DATE
            END_EVENT
            ASSIGNMENTS {
                ID
                CREATE_DATE
                ROOT_ASSIGNMENT_ID
                EFFECTIVE_FROM
                EFFECTIVE_TO

                ARTEFACTS {
                    ARTEFACT_ID
                    ARTEFACT_TECH_LABEL
                    ARTEFACT_LABEL
                    ARTEFACT_DESC
                    ARTEFACT_TYPE_ID
                    ARTEFACT_TYPE_DESC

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
                MODEL_NAME
                MODEL_DESC
                MODEL_VERSION
            }
        }
    }
`;

export default query;
