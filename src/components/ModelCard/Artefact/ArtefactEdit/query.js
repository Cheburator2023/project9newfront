const query = `
  mutation($model: String!, $artefact: InputArtefact) {
    updateArtefactsHistory(
      MODEL_ID: $model,
      ARTEFACT: $artefact
    )
  }
`;

export default query;
