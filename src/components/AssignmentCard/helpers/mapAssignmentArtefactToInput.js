export default (assignmentArtefact) =>
  assignmentArtefact.VALUES.map((v) => ({
    ARTEFACT_ID: assignmentArtefact.ARTEFACT_ID,
    ARTEFACT_TECH_LABEL: assignmentArtefact.ARTEFACT_TECH_LABEL,
    ARTEFACT_VALUE_ID: v.ARTEFACT_VALUE_ID,
    ARTEFACT_STRING_VALUE: v.ARTEFACT_STRING_VALUE,
    ARTEFACT_ORIGINAL_VALUE: v.ARTEFACT_ORIGINAL_VALUE,
  }));
