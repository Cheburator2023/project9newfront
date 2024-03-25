export default `
  query ($id: BigInt!, $version: BigInt!, $card: [String]) {
    card(ROOT_MODEL_ID: $id, MODEL_VERSION: $version, type: $card) {
      CLASSIFICATORS {
        ARTEFACT_LABEL
        VALUES {
          ARTEFACT_VALUE
        }
      }
    }
  }
`;
