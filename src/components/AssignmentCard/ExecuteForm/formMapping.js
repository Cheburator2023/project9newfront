import * as Yup from 'yup';

import { fieldMapping, initValue } from '../helpers/formMapping';

export default (artefacts, assignment) =>
  artefacts.reduce(
    (prev, artefact) => {
      const field = fieldMapping(artefact);

      // Form field
      prev.fields.push(field);

      // Initilal Value
      prev.initialValues[field.id] = initValue(field, assignment.ARTEFACTS);

      // Validation
      prev.validationSchema[field.id] = Yup.mixed();
      if (field.require) prev.validationSchema[field.id] = prev.validationSchema[field.id].required('Обязательный');

      if ((field.type === 'multi-dropdown' || artefact.IS_CLASS_FLG === 1) && field.require)
        prev.validationSchema[field.id] = Yup.array().min(1);

      return prev;
    },
    {
      initialValues: {},
      validationSchema: {},
      fields: [],
    },
  );
