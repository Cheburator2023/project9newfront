const QUARTER_EDIT_PERIOD_MONTHS = 2;
const QUARTER_EDIT_PERIOD_DAYS = 0;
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
  const prevYear = currentYear - 1;

  yearMap[currentYear] = [{}, {}, {}, {}];

  data.forEach(item => {
    const year = item.CONFIRMATION_YEAR;
    if (!yearMap[year]) yearMap[year] = [{}, {}, {}, {}];
    const quarterIndex = item.QUARTER - 1;
    yearMap[year][quarterIndex] = item;
  });

  if (!yearMap[prevYear] && canEdit(4, prevYear)) {
    yearMap[prevYear] = [{}, {}, {}, {}];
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
 * Returns true when quarter data differs from initial state.
 * @param {Object} currentQuarter
 * @param {Object} initialQuarter
 * @returns {boolean}
 */
const isQuarterChanged = (currentQuarter, initialQuarter) =>
  currentQuarter.CONFIRMED !== initialQuarter.CONFIRMED ||
  currentQuarter.ARTIFACT_LINK !== initialQuarter.ARTIFACT_LINK ||
  currentQuarter.CONFIRMATION_DATE !== initialQuarter.CONFIRMATION_DATE;

/**
 * Collects changed quarters from the current form state.
 * @param {Object} state
 * @param {Object} initialState
 * @returns {Array<Object>}
 */
const getChangedQuarters = (state, initialState) => {
  const changedQuarters = [];

  Object.keys(state).forEach((year) => {
    Object.keys(state[year]).forEach((quarter) => {
      const currentQuarter = state[year][quarter];
      const initialQuarter = initialState[year][quarter];

      if (isQuarterChanged(currentQuarter, initialQuarter)) {
        changedQuarters.push({
          year,
          quarter,
          currentQuarter,
          initialQuarter
        });
      }
    });
  });

  return changedQuarters;
};

/**
 * Validates quarter edited in the current session.
 * @param {Object} quarterData
 * @returns {boolean}
 */
const isChangedQuarterValid = ({ currentQuarter }) => {
  const hasAnyValue =
    Boolean(currentQuarter.CONFIRMATION_DATE) ||
    Boolean(currentQuarter.CONFIRMED) ||
    Boolean(currentQuarter.ARTIFACT_LINK);

  if (!hasAnyValue) {
    return true;
  }

  if (!currentQuarter.CONFIRMATION_DATE) {
    return false;
  }

  if (currentQuarter.CONFIRMED && !currentQuarter.ARTIFACT_LINK) {
    return false;
  }

  return true;
};

/**
 * Prepares payload with changed quarters only.
 * @param {Object} state
 * @param {Object} initialState
 * @returns {Array<Object>}
 */
const getUpdatedData = (state, initialState) =>
  getChangedQuarters(state, initialState).map(({ year, quarter, currentQuarter, initialQuarter }) => {
    const data = {
      QUARTER: quarter,
      CONFIRMATION_YEAR: Number(year)
    };

    if (currentQuarter.ARTIFACT_LINK !== initialQuarter.ARTIFACT_LINK) {
      data.ARTIFACT_LINK = currentQuarter.ARTIFACT_LINK;
    }

    if (currentQuarter.CONFIRMATION_DATE !== initialQuarter.CONFIRMATION_DATE) {
      data.CONFIRMATION_DATE = currentQuarter.CONFIRMATION_DATE;
    }

    if (currentQuarter.CONFIRMED !== initialQuarter.CONFIRMED) {
      data.CONFIRMED = currentQuarter.CONFIRMED;
    }

    return data;
  });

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
const getEndOfQuarter = (quarter, year) =>
  new Date(year, quarter * 3, 0, 23, 59, 59, 999);

/**
 * Returns the start date of a given quarter and year.
 * @param {number} quarter - Quarter number (1-4).
 * @param {number} year - Full year (e.g., 2023).
 * @returns {Date}
 */
const getStartOfQuarter = (quarter, year) =>
  new Date(year, (quarter - 1) * 3, 1, 0, 0, 0, 0);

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
 * Adds a specified number of months and days to a given date.
 * Safely adjusts for month overflows and varying month lengths.
 *
 * @param {Date} date - The base date to modify.
 * @param {number} months - Number of months to add.
 * @param {number} days - Number of days to add.
 * @returns {Date} A new Date object with the added time.
 */
const addMonthsAndDays = (date, months, days) => {
  const base = new Date(date.getTime());
  const targetMonth = base.getMonth() + months;
  const targetYear = base.getFullYear() + Math.floor(targetMonth / 12);
  const newMonth = targetMonth % 12;
  const currentDay = base.getDate();
  const daysInTargetMonth = new Date(targetYear, newMonth + 1, 0).getDate();
  const day = Math.min(currentDay, daysInTargetMonth);
  const shiftedDate = new Date(targetYear, newMonth, day, base.getHours(), base.getMinutes(), base.getSeconds(), base.getMilliseconds());
  shiftedDate.setTime(shiftedDate.getTime() + days * 24 * 60 * 60 * 1000);
  return shiftedDate;
};

/**
 * Determines whether the specified quarter and year can be edited.
 * @param {number} quarter - Quarter number (1-4).
 * @param {number} [year=getNow().getFullYear()] - Year to check.
 * @returns {boolean}
 */
const canEdit = (quarter, year = new Date().getFullYear()) => {
  if (quarter < 1 || quarter > 4) {
    throw new Error('Quarter must be between 1 and 4');
  }

  const now = new Date();
  const startOfQuarter = getStartOfQuarter(quarter, year);
  const endOfQuarter = getEndOfQuarter(quarter, year);

  if (now < startOfQuarter) return false;
  if (now <= endOfQuarter) return true;

  const gracePeriodEnd = addMonthsAndDays(endOfQuarter, QUARTER_EDIT_PERIOD_MONTHS, QUARTER_EDIT_PERIOD_DAYS);

  return now <= gracePeriodEnd;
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
  getChangedQuarters,
  isChangedQuarterValid,
  getUpdatedData,
  canEdit,
  getStartOfQuarter,
  getEndOfQuarter,
  prepareFormData,
  convertToDateString
};
