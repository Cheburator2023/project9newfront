import moment from 'moment';

const mapValues = (formValues, artefacts) =>
  Object.keys(formValues).reduce((acc, item) => {
    const id = item.split('artefact-')[1];

    const artefact = artefacts.find((a) => a.ARTEFACT_ID === +id);

    if (!artefact) return acc;

    const tech = artefact.ARTEFACT_TECH_LABEL;

    let value = ['dropdown'].includes(artefact.ARTEFACT_TYPE_DESC)
      ? artefact.VALUES.find((v) => v.ARTEFACT_VALUE_ID === formValues[item])?.ARTEFACT_VALUE
      : formValues[item];

    value = typeof value === 'string' ? value.replace(',', '.') : value;

    return { ...acc, [tech]: value };
  }, {});

const getModelArtefactValue = (modelField, artefactTechLabel) => {
  if (!modelField || typeof modelField !== 'object') return null;
  
  const modelData = Object.entries(modelField)[0];

  if (!modelData) return null;

  return modelData[1]?.ARTEFACTS?.find((a) => a.ARTEFACT_TECH_LABEL === artefactTechLabel)?.VALUES[0]
    ?.ARTEFACT_STRING_VALUE;
};

const calcMrRateSegment = (values) => {
  const { validation_result, mr_sign_adjacency_model } = values;

  if (!mr_sign_adjacency_model) return validation_result;

  const validationResultAdjacencyModel = getModelArtefactValue(mr_sign_adjacency_model, 'validation_result');

  if (validation_result === '2') return '2';

  if (!validationResultAdjacencyModel) return validation_result;

  return validationResultAdjacencyModel;
};

const isInvalidCheck = (...values) => values.some((v) => Number.isNaN(v));
const toFormat = (value) => value.toFixed(4);

const calcMrRateA = (values) => {
  const { mr_last_validation_date, validation_result } = values;

  const yearsPast = moment().diff(moment(mr_last_validation_date, 'DD.MM.YYYY HH:mm'), 'years');

  if (yearsPast < 1 || validation_result === '2') return 1;

  return toFormat(1.3 + 0.1 * (yearsPast - 1));
};

const calcMrRatioKValidation = (values) => {
  const tests = [
    values.mr_test_result_1,
    values.mr_test_result_2,
    values.mr_test_result_3,
    values.mr_test_result_4,
    values.mr_test_result_5,
    values.mr_test_result_6,
    values.mr_test_result_7,
    values.mr_test_result_8,
  ];

  const parsedTests = tests.map((t) => parseFloat(t));

  if (isInvalidCheck(...parsedTests)) return 'н/д';

  return toFormat(parsedTests.reduce((acc, t) => acc + t) / 16);
};

const calcMrRatioKDevelop = (values) => {
  const tests = [
    values.mr_test_result_1_ds,
    values.mr_test_result_2_ds,
    values.mr_test_result_3_ds,
    values.mr_test_result_4_ds,
    values.mr_test_result_5_ds,
    values.mr_test_result_6_ds,
    values.mr_test_result_7_ds,
    values.mr_test_result_8_ds,
  ];

  const parsedTests = tests.map((t) => parseFloat(t));

  if (isInvalidCheck(...parsedTests)) return 'н/д';

  return toFormat(parsedTests.reduce((acc, t) => acc + t) / 16);
};

const calcMrRatioKResult = (values) => {
  const { mr_ratio_k_validation, mr_ratio_k_develop } = values;

  const mrRatioKValidation = parseFloat(mr_ratio_k_validation);
  const mrRatioKDevelop = parseFloat(mr_ratio_k_develop);

  if (isInvalidCheck(mrRatioKValidation)) return '';

  if (mrRatioKDevelop >= 0) return toFormat(mrRatioKValidation * 0.8 + mrRatioKDevelop * 0.2);

  return toFormat(mrRatioKValidation);
};

const calcMrRatioKProcessAnalysis = (values) => {
  const tests = [values.mr_test_result_9, values.mr_test_result_10, values.mr_test_result_11, values.mr_test_result_12];

  const parsedTests = tests.map((t) => parseFloat(t));

  if (isInvalidCheck(...parsedTests)) return 'н/д';

  return toFormat(parsedTests.reduce((acc, t) => acc + t) / 8);
};

const calcMrRateK = (values) => {
  const { validation_result, mr_sign_excessive_conservatism, mr_ratio_k_result, mr_ratio_k_process_analysis } = values;

  const mrRatioKResult = parseFloat(mr_ratio_k_result);
  const mrRatioKProcessAnalysis = parseFloat(mr_ratio_k_process_analysis);

  if (validation_result === '0' || mr_sign_excessive_conservatism) return 0;

  if (isInvalidCheck(mrRatioKResult, mrRatioKProcessAnalysis)) return 'н/д';

  if (validation_result === '1') return toFormat((2 / 3) * mrRatioKResult + (1 / 3) * mrRatioKProcessAnalysis);

  return 1;
};

const calcMrRatioKProcesModels = (values) => {
  const {
    validation_result,
    mr_sign_excessive_conservatism,
    mr_ratio_k_result,
    mr_ratio_k_process_analysis,
    mr_last_validation_date,
    mr_rate_segment,
  } = values;

  const mrRatioKResult = parseFloat(mr_ratio_k_result);
  const mrRatioKProcessAnalysis = parseFloat(mr_ratio_k_process_analysis);

  const yearsPast = moment().diff(moment(mr_last_validation_date, 'DD.MM.YYYY HH:mm'), 'years');

  if (validation_result === '0' && yearsPast >= 1) return 0.25;

  if (mr_rate_segment === '0' || mr_sign_excessive_conservatism) return 0;

  if (isInvalidCheck(mrRatioKResult, mrRatioKProcessAnalysis)) return 'н/д';

  if (mr_rate_segment === '1') return toFormat((2 / 3) * mrRatioKResult + (1 / 3) * mrRatioKProcessAnalysis);

  return 1;
};

const calcMrRateAdjacency = (values) => {
  const { mr_sign_adjacency_model, mr_ratio_k_proces_models } = values;

  const mrRatioKProcessModels = parseFloat(mr_ratio_k_proces_models);

  if (isInvalidCheck(mrRatioKProcessModels)) return 'н/д';

  if (!mr_sign_adjacency_model) return toFormat(mrRatioKProcessModels);

  const mrRatioKProcessAdjacencyModel = getModelArtefactValue(mr_sign_adjacency_model, 'mr_ratio_k_proces_models');

  if (!mrRatioKProcessAdjacencyModel) return toFormat(mrRatioKProcessModels);

  return toFormat(
    mrRatioKProcessModels >= parseFloat(mrRatioKProcessAdjacencyModel)
      ? mrRatioKProcessModels
      : parseFloat(mrRatioKProcessAdjacencyModel),
  );
};

const calcMrRatioKFinalObsolescence = (values) => {
  const { mr_rate_a_obsolescence, mr_rate_adjacency } = values;

  const mrRateA = parseFloat(mr_rate_a_obsolescence);
  const mrRateAdjacency = parseFloat(mr_rate_adjacency);

  if (isInvalidCheck(mrRateA, mrRateAdjacency)) return 'н/д';

  if (mrRateA * mrRateAdjacency < 1) return toFormat(mrRateA * mrRateAdjacency);

  return 1;
};

export const modelRiskRecalc = (artefacts) => (formValues) => {
  const values = mapValues(formValues, artefacts);

  return {
    mr_rate_segment: calcMrRateSegment(values),
    mr_rate_a_obsolescence: calcMrRateA(values),
    mr_ratio_k_validation: calcMrRatioKValidation(values),
    mr_ratio_k_develop: calcMrRatioKDevelop(values),
    mr_ratio_k_result: calcMrRatioKResult(values),
    mr_ratio_k_process_analysis: calcMrRatioKProcessAnalysis(values),
    mr_rate_k: calcMrRateK(values),
    mr_ratio_k_proces_models: calcMrRatioKProcesModels(values),
    mr_rate_adjacency: calcMrRateAdjacency(values),
    mr_ratio_k_final_obsolescence: calcMrRatioKFinalObsolescence(values),
  };
};
