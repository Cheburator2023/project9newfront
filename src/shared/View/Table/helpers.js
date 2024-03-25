import moment from 'moment';

const dateParse = (data) => moment(data, ['DD.MM.YYYY', 'DD.MM.YYYY HH:mm', 'YYYY-MM-DDTHH:mm:ss.SSSZ'], true);

const getSortedRows = (rows, { key, direction }) =>
  rows.sort((a, b) => {
    const [aValue, bValue] = [a[key].value, b[key].value];

    let compareResult;

    if (dateParse(aValue).isValid() && dateParse(bValue).isValid()) {
      compareResult = dateParse(aValue) > dateParse(bValue);
    } else if (parseInt(aValue) && parseInt(bValue)) {
      compareResult = parseInt(aValue) > parseInt(bValue);
    } else {
      compareResult = aValue > bValue;
    }

    if (direction === 'asc') {
      return compareResult ? 1 : -1;
    }
    return compareResult ? -1 : 1;
  });

const getFilteredRows = (rows, headers, searchString) =>
  rows.filter(
    (row) =>
      headers
        .map(({ key }) => row[key]?.displayValue ?? row[key].value)
        .join(' ')
        .toLowerCase()
        .split(searchString.toLowerCase()).length > 1,
  );

export { getSortedRows, getFilteredRows };
