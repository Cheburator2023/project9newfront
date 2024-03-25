import { Tooltip } from '@material-ui/core';
import React from 'react';

import useStyles from './styles';

import camelize from '../../../utils/camelize/camelize';
import t from '../../../utils/translator/translatorFunc';

const SimpleList = ({ data, name }) => {
  const classes = useStyles();

  const printData = (pData) => {
    if (typeof pData === 'string') {
      return pData.slice(0, 100);
    }

    if (Array.isArray(pData) && pData.every((d) => typeof d === 'string')) {
      return pData.join(', ');
    }

    return pData;
  };

  return (
    <div>
      {data.map((d) => (
        <div key={`simple.list.${d.label}.${d.value}`} className={classes.item}>
          <Tooltip title={d.label}>
            <div className={classes.label}>{t(`${name}.${d.label}`)}</div>
          </Tooltip>
          <div>:</div>
          <Tooltip title={typeof d.value === typeof 'string' ? d.value : ''}>
            <div data-test-id={camelize(d.label)} className={classes.value}>
              {printData(d.value)}
            </div>
          </Tooltip>
        </div>
      ))}
    </div>
  );
};

export default SimpleList;
