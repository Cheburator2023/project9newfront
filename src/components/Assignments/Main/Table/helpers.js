import moment from 'moment';

const filterByStatuses = (assignmentStatus, statusesToFilter) => {
  if (!statusesToFilter.length) {
    return true;
  }

  return statusesToFilter.includes(assignmentStatus);
};

const filterByArtefacts = (assignments, chosenArtefactsToFilter) => {
  const chosenArtefactsWithValues = Object.keys(chosenArtefactsToFilter).reduce((prevValue, artefactId) => {
    const chosenArtefactValue = chosenArtefactsToFilter[artefactId];
    let artefactValueToAdd = null;

    if (Array.isArray(chosenArtefactValue) && chosenArtefactValue.length) {
      artefactValueToAdd = chosenArtefactValue;
    } else if (chosenArtefactValue) {
      artefactValueToAdd = [chosenArtefactValue];
    } else {
      return prevValue;
    }

    return {
      ...prevValue,
      [artefactId]: artefactValueToAdd,
    };
  }, null);

  if (!chosenArtefactsWithValues) {
    return true;
  }

  const chosenArtefactsIds = Object.keys(chosenArtefactsWithValues).map((artefactId) => parseInt(artefactId));

  const rootAssignmentsSortedByDate = assignments.sort(
    (a, b) => moment(b.EFFECTIVE_TO, 'DD.MM.YYYY HH:mm') - moment(a.EFFECTIVE_TO, 'DD.MM.YYYY HH:mm'),
  );

  const { ARTEFACTS: rootAssignmentArtefacts } = rootAssignmentsSortedByDate[0];

  const filteredRootAssignmentArtefacts = rootAssignmentArtefacts.filter(({ ARTEFACT_ID, VALUES }) => {
    if (chosenArtefactsIds.includes(ARTEFACT_ID)) {
      const chosenArtefactValues = chosenArtefactsWithValues[ARTEFACT_ID];

      const filteredValues = VALUES.filter(
        ({ ARTEFACT_VALUE_ID, ARTEFACT_STRING_VALUE }) =>
          chosenArtefactValues.includes(ARTEFACT_VALUE_ID) || chosenArtefactValues.includes(ARTEFACT_STRING_VALUE),
      );

      return filteredValues.length !== 0;
    }

    return false;
  });

  return filteredRootAssignmentArtefacts.length === chosenArtefactsIds.length;
};

const lessMonthCheck = (dateToCheck) => {
  const date = moment(dateToCheck, 'DD.MM.YYYY', true);

  if (!date.isValid()) return false;

  return date.subtract(1, 'month').isBefore();
};

export { filterByArtefacts, filterByStatuses, lessMonthCheck };
