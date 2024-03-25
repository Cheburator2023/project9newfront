import moment from 'moment';
import * as Yup from 'yup';

import { fieldMapping } from '../../helpers/formMapping';

const initialValue = (artefact) => {
  switch (artefact.ARTEFACT_TYPE_DESC) {
    case 'dropdown':
      if (artefact.IS_CLASS_FLG) {
        return [];
      }
      return artefact.VALUES.length > 0 ? artefact.VALUES[0].ARTEFACT_VALUE_ID : '';
    case 'multi-dropdown':
      return [];
    case 'retro-date':
    case 'date':
      return moment().format('DD.MM.YYYY HH:mm').toString();
    case 'boolean':
      return false;
    default:
      return '';
  }
};

export default (artefacts) =>
  artefacts.reduce(
    (prev, artefact) => {
      const field = fieldMapping(artefact);

      prev.fields.push(field);

      prev.initialValues[field.id] = initialValue(artefact);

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
