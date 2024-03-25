const filterByClassificators = (classificators, chosenArtefacts) => {
  const chosenArtefactsWithValues = Object.keys(chosenArtefacts).reduce((prevValue, artefactId) => {
    if (chosenArtefacts[artefactId].length) {
      return {
        ...prevValue,
        [artefactId]: chosenArtefacts[artefactId],
      };
    }

    return prevValue;
  }, null);

  if (!chosenArtefactsWithValues) {
    return true;
  }

  const chosenArtefactsIds = Object.keys(chosenArtefactsWithValues).map((artefactId) => parseInt(artefactId));

  const filteredClassificators = classificators.filter(({ ARTEFACT_ID, VALUES }) => {
    if (chosenArtefactsIds.includes(ARTEFACT_ID)) {
      const chosenArtefactValues = chosenArtefacts[ARTEFACT_ID];

      const uniqueClassificatorValues = new Set(VALUES.map(({ ARTEFACT_VALUE_ID }) => ARTEFACT_VALUE_ID));
      const filteredClassificatorValues = Array.from(uniqueClassificatorValues).filter((artefactValueId) =>
        chosenArtefactValues.includes(artefactValueId),
      );

      return filteredClassificatorValues.length === chosenArtefactValues.length;
    }

    return false;
  });

  return filteredClassificators.length === chosenArtefactsIds.length;
};

export { filterByClassificators };
