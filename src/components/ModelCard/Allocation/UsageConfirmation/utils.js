const prepareData = (data) => {
  // Создать объект для хранения данных по годам
  const yearMap = {};

  // Получить текущий год во время вызова функции
  const currentYear = new Date().getFullYear();

  // Добавить текущий год с пустыми кварталами заранее
  yearMap[currentYear] = [{}, {}, {}, {}]; // 4 квартала

  // Перебор входных данных
  data.forEach(item => {
    const year = item.CONFIRMATION_YEAR;

    // Если год еще не добавлен в yearMap, добавляем его
    if (!yearMap[year]) {
      yearMap[year] = [{}, {}, {}, {}]; // 4 квартала
    }

    // Определить индекс квартала
    const quarterIndex = item.QUARTER - 1;
    yearMap[year][quarterIndex] = item;
  });

  // Преобразуем yearMap в требуемую структуру с заполненными недостающими кварталами
  const result = {};
  for (const year in yearMap) {
    const quarters = yearMap[year];

    // Инициализируем объект для каждого года
    if (!result[year]) {
      result[year] = {};
    }

    // Подготовка данных для кварталов с заполненными значениями по умолчанию
    const sortedQuarters = [];
    for (let i = 0; i < 4; i++) {
      if (!quarters[i] || Object.keys(quarters[i]).length === 0) {
        sortedQuarters.push({
          QUARTER: i + 1,
          CONFIRMED: false,
          ARTIFACT_LINK: null,
          CONFIRMATION_DATE: undefined,
          CONFIRMATION_YEAR: year
        });
      } else {
        sortedQuarters.push(quarters[i]);
      }
    }

    // Перенос данных в результирующий объект
    sortedQuarters.forEach(quarter => {
      result[year][quarter.QUARTER] = {
        CONFIRMED: quarter.CONFIRMED,
        ARTIFACT_LINK: quarter.ARTIFACT_LINK,
        CONFIRMATION_DATE: quarter.CONFIRMATION_DATE
      };
    });
  }

  return result;
};

const isWeekend = (date) => {
  const day = date.getDay();
  return day === 0 || day === 6;
};

const getEndOfQuarter = (quarter, year) => {
  switch (quarter) {
    case 1:
      return new Date(year, 2, 31);
    case 2:
      return new Date(year, 5, 30);
    case 3:
      return new Date(year, 8, 30);
    case 4:
      return new Date(year, 11, 31);
  }
};

const getStartOfQuarter = (quarter, year) => {
  switch (quarter) {
    case 1:
      return new Date(year, 0, 1);
    case 2:
      return new Date(year, 3, 1);
    case 3:
      return new Date(year, 6, 1);
    case 4:
      return new Date(year, 9, 1);
  }
};

const countWorkingDays = (startDate, endDate) => {
  let count = 0;
  let curDate = new Date(startDate);

  while (curDate <= endDate) {
    if (!isWeekend(curDate)) {
      count++;
    }
    curDate.setDate(curDate.getDate() + 1);
  }
  return count;
};

const canEdit = (quarter, year = new Date().getFullYear()) => {
  if (quarter < 1 || quarter > 4) {
    throw new Error('Quarter must be between 1 and 4');
  }

  const now = new Date();
  const currentYear = now.getFullYear();

  if (Number(year) !== currentYear) {
    return false;
  }

  const currentMonth = now.getMonth();
  const currentQuarter = Math.floor(currentMonth / 3) + 1;

  const startOfRequestedQuarter = getStartOfQuarter(quarter, currentYear);
  const endOfRequestedQuarter = getEndOfQuarter(quarter, currentYear);

  // Если текущая дата находится в заданном квартале, возвращаем true
  if (now >= startOfRequestedQuarter && now <= endOfRequestedQuarter) {
    return true;
  }

  // Получаем конец предыдущего квартала относительно текущего времени
  const endOfPreviousQuarter = getEndOfQuarter(currentQuarter === 1 ? 4 : currentQuarter - 1,
    currentQuarter === 1 ? currentYear - 1 : currentYear);

  // Следующий день после конца предыдущего квартала
  const nextDayAfterEndOfPreviousQuarter = new Date(endOfPreviousQuarter);
  nextDayAfterEndOfPreviousQuarter.setDate(nextDayAfterEndOfPreviousQuarter.getDate() + 1);

  // Проверяем количество прошедших рабочих дней после конца предыдущего квартала
  if (nextDayAfterEndOfPreviousQuarter <= now) {
    const daysPassed = Math.floor((now - nextDayAfterEndOfPreviousQuarter) / (1000 * 60 * 60 * 24));
    if (daysPassed < 30) {
      // Разрешено редактировать и текущий и предыдущий квартал до указанного числа рабочих дней
      if (quarter === currentQuarter - 1 || quarter === currentQuarter) {
        return true;
      }
    }
  }

  return false;
};


const prepareFormData = (model, file, name, key) => {
  const data = new FormData();
  data.append('file', file);
  data.append('model', model);
  data.append('name', name);
  data.append('key', key);
  return data;
};


export { prepareData, canEdit, getStartOfQuarter, getEndOfQuarter, prepareFormData };
