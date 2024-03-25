import React, { useCallback } from 'react';

import { Checkbox } from '../../../shared/Form/Input/Checkbox';
import { DatePicker } from '../../../shared/Form/Input/Datepicker';

export function ModelDateBlock({
  modelInitDate,
  modelRemovalDate,
  modelUpdateDate,
  onlyProdModels,
  spicificDateUnloadingFlag,
  spicificDateUnloading,
  setSpicificDateUnloading,
  setSpicificDateUnloadingFlag,
  setOnlyProdModels,
  setModelInitDate,
  setModelRemovalDate,
  setModelUpdateDate,
}) {
  const [initStartDate, initEndDate] = modelInitDate;
  const [removalStartDate, removalEndDate] = modelRemovalDate;
  const [updateStartDate] = modelUpdateDate;

  const handleChangeModelInitDate = useCallback(
    ([newInitStartDate, newInitEndDate]) => {
      if (newInitStartDate !== initStartDate || newInitEndDate !== initEndDate) {
        setModelInitDate([newInitStartDate, newInitEndDate]);

        const isRemovalDateOverlap = (newInitEndDate || newInitStartDate) > removalStartDate;

        if (isRemovalDateOverlap && removalStartDate) {
          setModelRemovalDate([null, null]);
        }

        const isUpdateDateOverlap = (newInitEndDate || newInitStartDate) > updateStartDate;

        if (isUpdateDateOverlap && updateStartDate) {
          setModelUpdateDate([null, null]);
        }
      }
    },
    [modelInitDate, modelRemovalDate, modelUpdateDate, setModelInitDate, setModelRemovalDate, setModelUpdateDate],
  );

  const handleChangeModelRemovalDate = useCallback(
    ([newRemovalStartDate, newRemovalEndDate]) => {
      if (newRemovalStartDate !== removalStartDate || newRemovalEndDate !== removalEndDate) {
        setModelRemovalDate([newRemovalStartDate, newRemovalEndDate]);

        const isUpdateDateOverlap = (newRemovalEndDate || newRemovalStartDate) < updateStartDate;

        if (isUpdateDateOverlap && updateStartDate) {
          setModelUpdateDate([null, null]);
        }
      }
    },
    [modelRemovalDate, modelUpdateDate, setModelRemovalDate, setModelUpdateDate],
  );

  const handleChangeActiveModelsFlag = useCallback(
    ({ target }) => {
      if (target.checked) {
        setModelRemovalDate([null, null]);
        setModelUpdateDate([null, null]);

        setOnlyProdModels(true);
      } else {
        setOnlyProdModels(false);
      }
    },
    [setModelRemovalDate, setModelUpdateDate, setOnlyProdModels],
  );

  const handleChangeSpicificDateUnloadingFlag = useCallback(
    ({ target }) => {
      if (target.checked) {
        setModelInitDate([null, null]);
        setModelRemovalDate([null, null]);
        setModelUpdateDate([null, null]);

        setOnlyProdModels(false);
        setSpicificDateUnloadingFlag(true);
      } else {
        setSpicificDateUnloading(null);
        setSpicificDateUnloadingFlag(false);
      }
    },
    [setModelRemovalDate, setModelUpdateDate, setOnlyProdModels],
  );

  return (
    <>
      <div style={{ marginBottom: 30 }}>
        <Checkbox
          label="Выгрузка на указанную дату"
          checked={spicificDateUnloadingFlag}
          onChange={handleChangeSpicificDateUnloadingFlag}
        />
      </div>
      <div style={{ marginBottom: 30 }}>
        <DatePicker
          isClearable
          disabled={!spicificDateUnloadingFlag}
          selected={spicificDateUnloading}
          onChange={(update) => {
            setSpicificDateUnloading(update);
          }}
          label="Дата выгрузки"
        />
      </div>
      <div style={{ marginBottom: 30 }}>
        <DatePicker
          isClearable
          selectsRange
          disabled={spicificDateUnloadingFlag}
          date={modelInitDate}
          onChange={handleChangeModelInitDate}
          label="Дата введения модели в эксплуатацию"
        />
      </div>
      <div style={{ marginBottom: 30 }}>
        <Checkbox label="Действующие модели" checked={onlyProdModels} onChange={handleChangeActiveModelsFlag} />
      </div>
      <div style={{ marginBottom: 30 }}>
        <DatePicker
          selectsRange
          isClearable
          date={modelRemovalDate}
          disabled={onlyProdModels || spicificDateUnloadingFlag}
          minDate={initEndDate || initStartDate}
          onChange={handleChangeModelRemovalDate}
          label="Дата выведения модели РС / Модели из эксплуатации"
        />
      </div>
      <div style={{ marginBottom: 30 }}>
        <DatePicker
          selectsRange
          isClearable
          date={modelUpdateDate}
          disabled={onlyProdModels || spicificDateUnloadingFlag}
          minDate={initEndDate || initStartDate}
          maxDate={removalEndDate || removalStartDate}
          onChange={(update) => {
            setModelUpdateDate(update);
          }}
          label="Отчетная дата / дата последних изменений информации о модели"
        />
      </div>
    </>
  );
}

