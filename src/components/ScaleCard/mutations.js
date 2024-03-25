import { gql } from '@apollo/client';

const ADD_MODELS = gql`
  mutation ($ROOT_RISK_SCALE_ID: Int!, $RISK_SCALE_MODELS: [String]) {
    addModels(ROOT_RISK_SCALE_ID: $ROOT_RISK_SCALE_ID, RISK_SCALE_MODELS: $RISK_SCALE_MODELS)
  }
`;

const ADD_RANK = gql`
  mutation ($data: RankInput, $ROOT_RISK_SCALE_ID: Int!) {
    addRank(data: $data, ROOT_RISK_SCALE_ID: $ROOT_RISK_SCALE_ID)
  }
`;

const DELETE_MODELS = gql`
  mutation ($ROOT_RISK_SCALE_ID: Int!, $RISK_SCALE_MODELS: [String]) {
    deleteModels(ROOT_RISK_SCALE_ID: $ROOT_RISK_SCALE_ID, RISK_SCALE_MODELS: $RISK_SCALE_MODELS)
  }
`;

const DELETE_RANK = gql`
  mutation ($data: RankInput) {
    removeRank(data: $data)
  }
`;

const EDIT_RISK_SCALE = gql`
  mutation ($ROOT_RISK_SCALE_ID: Int!, $RISK_SCALE_NAME: String, $RISK_SCALE_DESC: String, $RISK_SCALE_STATUS: Int) {
    editRiskScale(
      ROOT_RISK_SCALE_ID: $ROOT_RISK_SCALE_ID
      RISK_SCALE_NAME: $RISK_SCALE_NAME
      RISK_SCALE_DESC: $RISK_SCALE_DESC
      RISK_SCALE_STATUS: $RISK_SCALE_STATUS
    )
  }
`;

const EDIT_RANK = gql`
  mutation ($data: RankInput) {
    editRank(data: $data)
  }
`;

const ADD_RISK_SCALE_ARTEFACT = gql`
  mutation ($data: InputArtefact, $ROOT_RISK_SCALE_ID: Int!) {
    addRiskScaleArtefact(data: $data, ROOT_RISK_SCALE_ID: $ROOT_RISK_SCALE_ID)
  }
`;

const EDIT_RISK_SCALE_ARTEFACT = gql`
  mutation ($ROOT_RISK_SCALE_ID: Int!, $ARTEFACT_ID: Int!, $ARTEFACT_VALUE_ID: BigInt, $ARTEFACT_STRING_VALUE: String) {
    editRiskScaleArtefact(
      ROOT_RISK_SCALE_ID: $ROOT_RISK_SCALE_ID
      ARTEFACT_ID: $ARTEFACT_ID
      ARTEFACT_VALUE_ID: $ARTEFACT_VALUE_ID
      ARTEFACT_STRING_VALUE: $ARTEFACT_STRING_VALUE
    )
  }
`;

export {
  ADD_MODELS,
  ADD_RANK,
  DELETE_MODELS,
  DELETE_RANK,
  EDIT_RANK,
  ADD_RISK_SCALE_ARTEFACT,
  EDIT_RISK_SCALE_ARTEFACT,
  EDIT_RISK_SCALE,
};
