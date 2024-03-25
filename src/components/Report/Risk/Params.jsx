import moment from 'moment';
import React, { useEffect, useState } from 'react';

import { DateBlock } from './DateBlock';

import useStyles from './styles';

const formatDate = (date) => (date ? moment(date).format('YYYY-MM-DD') : '');

export function Params({ onChange }) {
  const classes = useStyles();

  // Models operations dates
  const [scaleStartDate, setScaleStartDate] = useState([null, null]);
  const [scaleEndDate, setScaleEndDate] = useState([null, null]);
  const [slice, setSlice] = useState(null);

  useEffect(() => {
    onChange({
      scale_start_date_from: formatDate(scaleStartDate[0]),
      scale_start_date_to: formatDate(scaleStartDate[1]),
      scale_end_date_from: formatDate(scaleEndDate[0]),
      scale_end_date_to: formatDate(scaleEndDate[1]),
      slice: formatDate(slice),
    });
  }, [scaleStartDate, scaleEndDate, slice]);

  return (
    <div className={classes.container}>
      <DateBlock
        scaleStartDate={scaleStartDate}
        scaleEndDate={scaleEndDate}
        slice={slice}
        setScaleStartDate={setScaleStartDate}
        setScaleEndDate={setScaleEndDate}
        setSlice={setSlice}
      />
    </div>
  );
}
