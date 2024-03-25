import { gql } from '@apollo/client';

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

export { GET_BPMN };
