import { gql } from '@apollo/client';

const GET_BPMN_INSTANCES_BY_KEY = gql`
  query ($modelId: String!, $key: String!) {
    bpmnInstancesByKey(modelId: $modelId, key: $key) {
      BPMN_INSTANCE_ID
    }
  }
`;

const GET_BPMN = gql`
  query ($id: String!) {
    bpmn(id: $id) {
      id
      activity {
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

export { GET_BPMN_INSTANCES_BY_KEY, GET_BPMN };
