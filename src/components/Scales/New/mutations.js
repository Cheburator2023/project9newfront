import { gql } from '@apollo/client';

const ADD_RISK_SCALE = gql`
  mutation (
    $RISK_SCALE_NAME: String
    $RISK_SCALE_DESC: String
    $ARTEFACTS: [InputArtefact]
    $RISK_SCALE_MODELS: [String]
    $RISK_SCALE_RANGS: [RankInput]
    $VERSION: Int
    $PARENT_SCALE_ID: Int
  ) {
    newRiskScale(
      RISK_SCALE_NAME: $RISK_SCALE_NAME
      RISK_SCALE_DESC: $RISK_SCALE_DESC
      ARTEFACTS: $ARTEFACTS
      RISK_SCALE_MODELS: $RISK_SCALE_MODELS
      RISK_SCALE_RANKS: $RISK_SCALE_RANGS
      VERSION: $VERSION
      PARENT_SCALE_ID: $PARENT_SCALE_ID
    )
  }
`;

const ADD_RISK_SCALE_ARTEFACT = gql`
  mutation ($data: InputArtefact, $ROOT_RISK_SCALE_ID: Int!) {
    addRiskScaleArtefact(data: $data, ROOT_RISK_SCALE_ID: $ROOT_RISK_SCALE_ID)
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

const DELETE_MODELS = gql`
  mutation ($ROOT_RISK_SCALE_ID: Int!, $RISK_SCALE_MODELS: [String]) {
    deleteModels(ROOT_RISK_SCALE_ID: $ROOT_RISK_SCALE_ID, RISK_SCALE_MODELS: $RISK_SCALE_MODELS)
  }
`;

export { ADD_RISK_SCALE, ADD_RISK_SCALE_ARTEFACT, EDIT_RISK_SCALE, DELETE_MODELS };
