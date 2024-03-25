const mapper = (data, v) =>
  data
    .reduce((prev, curr) => {
      const values = v[`artefact-${curr.ARTEFACT_ID}`];

      prev.push(
        ...values.map((v) => ({
          ARTEFACT_ID: curr.ARTEFACT_ID,
          ARTEFACT_TECH_LABEL: curr.ARTEFACT_TECH_LABEL,
          ARTEFACT_STRING_VALUE: curr.VALUES.find((val) => val.ARTEFACT_VALUE_ID === v).ARTEFACT_VALUE,
          ARTEFACT_VALUE_ID: v,
        })),
      );

      return prev;
    }, [])
    .filter((item) => item.ARTEFACT_STRING_VALUE !== '' || item.ARTEFACT_VALUE_ID);

export default mapper;
