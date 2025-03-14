const QUARTER_EDIT_PERIOD_MONTHS = 3;
const MOCKED_DATE = null;

/**
 * Returns the current date or a mocked date if defined.
 * @returns {Date}
 */
const getNow = () => MOCKED_DATE ? new Date(MOCKED_DATE) : new Date();

/**
 * Prepares and structures data by year and quarter.
 * @param {Array<Object>} data - Input data array with CONFIRMATION_YEAR and QUARTER.
 * @returns {Object} - Structured data grouped by year and quarter.
 */
const prepareData = (data) => {
  const yearMap = {};
  const now = getNow();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const currentQuarter = Math.ceil((currentMonth + 1) / 3);

  yearMap[currentYear] = [{}, {}, {}, {}];

  data.forEach(item => {
    const year = item.CONFIRMATION_YEAR;
    if (!yearMap[year]) yearMap[year] = [{}, {}, {}, {}];
    const quarterIndex = item.QUARTER - 1;
    yearMap[year][quarterIndex] = item;
  });

  const prevQuarter = currentQuarter === 1 ? 4 : currentQuarter - 1;
  const prevYear = currentQuarter === 1 ? currentYear - 1 : currentYear;

  if (!yearMap[prevYear]) {
    const prevQuarterEnd = getEndOfQuarter(prevQuarter, prevYear);
    const editLimitDate = new Date(prevQuarterEnd);
    editLimitDate.setMonth(editLimitDate.getMonth() + QUARTER_EDIT_PERIOD_MONTHS);
    if (now <= editLimitDate) yearMap[prevYear] = [{}, {}, {}, {}];
  }

  const result = {};
  for (const year in yearMap) {
    const quarters = yearMap[year];
    result[year] = {};
    for (let i = 0; i < 4; i++) {
      result[year][i + 1] = {
        CONFIRMED: quarters[i]?.CONFIRMED || false,
        ARTIFACT_LINK: quarters[i]?.ARTIFACT_LINK || null,
        CONFIRMATION_DATE: quarters[i]?.CONFIRMATION_DATE,
      };
    }
  }
  return result;
};

/**
 * Checks if a given date falls on a weekend.
 * @param {Date} date
 * @returns {boolean}
 */
const isWeekend = (date) => [0, 6].includes(date.getDay());

/**
 * Returns the end date of a given quarter and year.
 * @param {number} quarter - Quarter number (1-4).
 * @param {number} year - Full year (e.g., 2023).
 * @returns {Date}
 */
const getEndOfQuarter = (quarter, year) => {
  const dates = [new Date(year, 2, 31), new Date(year, 5, 30), new Date(year, 8, 30), new Date(year, 11, 31)];
  return dates[quarter - 1];
};

/**
 * Returns the start date of a given quarter and year.
 * @param {number} quarter - Quarter number (1-4).
 * @param {number} year - Full year (e.g., 2023).
 * @returns {Date}
 */
const getStartOfQuarter = (quarter, year) => {
  const dates = [new Date(year, 0, 1), new Date(year, 3, 1), new Date(year, 6, 1), new Date(year, 9, 1)];
  return dates[quarter - 1];
};

/**
 * Counts working (non-weekend) days between two dates.
 * @param {Date} startDate
 * @param {Date} endDate
 * @returns {number}
 */
const countWorkingDays = (startDate, endDate) => {
  let count = 0;
  let curDate = new Date(startDate);
  while (curDate <= endDate) {
    if (!isWeekend(curDate)) count++;
    curDate.setDate(curDate.getDate() + 1);
  }
  return count;
};

/**
 * Determines whether the specified quarter and year can be edited.
 * @param {number} quarter - Quarter number (1-4).
 * @param {number} [year=getNow().getFullYear()] - Year to check.
 * @returns {boolean}
 */
const canEdit = (quarter, year = getNow().getFullYear()) => {
  if (quarter < 1 || quarter > 4) throw new Error('Quarter must be between 1 and 4');
  const now = getNow();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const currentQuarter = Math.ceil((currentMonth + 1) / 3);

  const startOfQuarter = getStartOfQuarter(quarter, year);
  const endOfQuarter = getEndOfQuarter(quarter, year);

  if (now >= startOfQuarter && now <= endOfQuarter) return true;

  const prevQuarter = currentQuarter === 1 ? 4 : currentQuarter - 1;
  const prevYear = currentQuarter === 1 ? currentYear - 1 : currentYear;
  if (quarter === prevQuarter && year === prevYear) {
    const prevQuarterEnd = getEndOfQuarter(prevQuarter, prevYear);
    const editLimitDate = new Date(prevQuarterEnd);
    editLimitDate.setMonth(editLimitDate.getMonth() + QUARTER_EDIT_PERIOD_MONTHS);
    return now <= editLimitDate;
  }

  return false;
};

/**
 * Prepares FormData object for file upload.
 * @param {string} model
 * @param {File} file
 * @param {string} name
 * @param {string} key
 * @returns {FormData}
 */
const prepareFormData = (model, file, name, key) => {
  const data = new FormData();
  data.append('file', file);
  data.append('model', model);
  data.append('name', name);
  data.append('key', key);
  return data;
};

/**
 * Converts a date string to 'YYYY-MM-DD' format.
 * @param {string} dateString
 * @returns {string}
 */
const convertToDateString = (dateString) => {
  const date = new Date(dateString);
  if (isNaN(date)) throw new Error('Invalid date format');
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export {
  getNow,
  prepareData,
  canEdit,
  getStartOfQuarter,
  getEndOfQuarter,
  prepareFormData,
  convertToDateString,
  QUARTER_EDIT_PERIOD_MONTHS
};
