import moment from 'moment';

export default (field) => {
  switch (field.type) {
    case 'date':
      return moment().format('YYYY-MM-DD').toString();
    case 'dropdown':
      if ('defaultValue' in field) {
        if (field.defaultValue) {
          return field.defaultValue;
        }
        return '';
      }
      return field.values[0].value;
    case 'RangTable':
    case 'model-form':
      return [];
    default:
      return '';
  }
};
