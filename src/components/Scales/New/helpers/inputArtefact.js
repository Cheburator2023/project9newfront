export default (data, v) =>
  Object.keys(v).reduce((prev, curr) => {
    const currentArtefact = data.filter((d) => d.ARTEFACT_TECH_LABEL === curr)[0];
    if (currentArtefact) {
      const isDropDownValue = currentArtefact.ARTEFACT_TYPE_DESC === 'dropdown';

      const value = v[curr];

      switch (true) {
        case isDropDownValue:
          prev.push({
            ARTEFACT_ID: currentArtefact.ARTEFACT_ID,
            ARTEFACT_TECH_LABEL: currentArtefact.ARTEFACT_TECH_LABEL,
            ARTEFACT_STRING_VALUE: currentArtefact.VALUES.find((val) => val.ARTEFACT_VALUE_ID === value).ARTEFACT_VALUE,
            ARTEFACT_VALUE_ID: value,
          });
          break;
        default:
          prev.push({
            ARTEFACT_ID: currentArtefact.ARTEFACT_ID,
            ARTEFACT_TECH_LABEL: currentArtefact.ARTEFACT_TECH_LABEL,
            ARTEFACT_STRING_VALUE: value,
            ARTEFACT_VALUE_ID: null,
          });
          break;
      }
    }
    return prev;
  }, []);
