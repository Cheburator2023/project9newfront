// ID артефактов, которые синхронизируются из SumRM
const SUMRM_ARTEFACT_IDS = [2660, 2661, 2662, 2073, 2104];

// Проверяет, является ли артефакт синхронизированным из SumRM
const isSumRMArtefact = (artefactId) => {
  return SUMRM_ARTEFACT_IDS.includes(parseInt(artefactId));
};

// Форматирует дату с учетом источника данных (SumRM или локальный Sum)
export const formatDateForSumRM = (timestampt, dateFormatted, artefactId) => {
  if (!timestampt || !dateFormatted) {
    return dateFormatted || '';
  }

  if (isSumRMArtefact(artefactId)) {
    try {
      return new Date(timestampt).toLocaleString('ru-RU', {
        timeZone: 'UTC',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      console.warn('Ошибка при форматировании timestampt:', error);
      return dateFormatted;
    }
  }

  return dateFormatted;
};

// Всегда форматирует дату из timestampt в UTC
export const formatDateFromTimestamp = (timestampt) => {
  if (!timestampt) return '';
  
  try {
    return new Date(timestampt).toLocaleString('ru-RU', {
      timeZone: 'UTC',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (error) {
    console.warn('Ошибка при форматировании timestampt:', error);
    return '';
  }
};
