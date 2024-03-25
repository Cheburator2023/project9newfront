export default (artefacts) =>
  artefacts.map((a) => ({
    label: a.ARTEFACT_LABEL,
    value: a.VALUES[0].ARTEFACT_STRING_VALUE,
    type: a.ARTEFACT_TYPE_DESC,
    attr_id: a.ARTEFACT_ID,
    required: !!+a.IS_REQUIRED_FLG,
  }));
