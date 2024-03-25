/**
 * Маппинг и объединение существующих значений артефакта с измененными.
 */
export const mapValues = (map, values) =>
  Object.entries(map).reduce((acc, [key, value]) => {
    const shouldMap = value === undefined && values[key] !== undefined;

    return {
      ...acc,
      [key]: shouldMap ? values[key] : value,
    };
  }, {});
