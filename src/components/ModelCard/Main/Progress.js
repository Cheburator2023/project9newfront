import { StepLabel } from '@material-ui/core';
import Step from '@material-ui/core/Step';
import Stepper from '@material-ui/core/Stepper';
import React from 'react';

import Link from '../../../shared/Link';
import t from '../../../utils/translator/translatorFunc';

import { checkForDateNotSet } from '../helpers';

const ModelProgress = ({ data, id, version }) => {
  const filterData = data.filter((d) => d.BPMN_KEY_DESC.split('_').length < 2);
  return (
    <div>
      <Stepper
        alternativeLabel
        nonLinear
        activeStep={filterData.findIndex((d) => !checkForDateNotSet(d.EFFECTIVE_TO)) + 1}
      >
        {filterData.map((d) => {
          const link =
            d.BPMN_KEY_DESC === 'initialization'
              ? `/model/${id}/${version}`
              : `/registry/${d.BPMN_KEY_DESC}/${id}/${version}`;

          return (
            <Step key={d.BPMN_KEY_DESC} completed={!checkForDateNotSet(d.EFFECTIVE_TO)}>
              <StepLabel>
                <Link to={link}>{t(`model.instance.${d.BPMN_KEY_DESC.toLowerCase()}`)}</Link>
              </StepLabel>
            </Step>
          );
        })}
      </Stepper>
    </div>
  );
};

export default ModelProgress;
