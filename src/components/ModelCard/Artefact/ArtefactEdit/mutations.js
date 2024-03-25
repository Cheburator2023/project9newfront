import { gql } from '@apollo/client';

const UPDATE_ARTEFACTS_HISTORY = gql`
  mutation ($model: String!, $artefact: InputArtefact) {
    updateArtefactsHistory(MODEL_ID: $model, ARTEFACT: $artefact)
  }
`;

export { UPDATE_ARTEFACTS_HISTORY };
