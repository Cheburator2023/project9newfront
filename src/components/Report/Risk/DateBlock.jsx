import React from 'react';

import { DatePicker } from '../../../shared/Form/Input/Datepicker';

export function DateBlock({ scaleStartDate, scaleEndDate, slice, setScaleStartDate, setScaleEndDate, setSlice }) {
  const [scaleStartDateFrom, scaleStartDateTo] = scaleStartDate;
  const [scaleEndDateFrom, scaleEndDateTo] = scaleEndDate;

  return (
    <>
      <div style={{ marginBottom: 30 }}>
        <DatePicker
          selectsRange
          isClearable
          date={scaleStartDate}
          maxDate={scaleEndDateTo}
          onChange={(update) => {
            setScaleStartDate(update);
          }}
          label="Дата начала действия шкалы"
        />
      </div>
      <div style={{ marginBottom: 30 }}>
        <DatePicker
          selectsRange
          isClearable
          date={scaleEndDate}
          minDate={scaleStartDateFrom}
          onChange={(update) => {
            setScaleEndDate(update);
          }}
          label="Дата окончания действия шкалы"
        />
      </div>
      <div style={{ marginBottom: 30 }}>
        <DatePicker
          isClearable
          selected={slice}
          minDate={scaleStartDateFrom}
          maxDate={scaleEndDateTo}
          onChange={(update) => {
            setSlice(update);
          }}
          label="Дата среза"
        />
      </div>
    </>
  );
}
