const checkForDateNotSet = (date) => {
  const year = date.split('-')[0];

  if (year === '9999') {
    return true;
  }

  return false;
};

const getArtefactByName = (artefacts, artefactName) =>
  artefacts.find(({ ARTEFACT_TECH_LABEL }) => ARTEFACT_TECH_LABEL === artefactName);

const checkUserForAccessGroups = (userGroups, accessGroups) =>
  userGroups.some((userGroupName) => accessGroups.includes(userGroupName));

export { checkForDateNotSet, getArtefactByName, checkUserForAccessGroups };
