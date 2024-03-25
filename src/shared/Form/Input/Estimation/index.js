import { Button } from '@material-ui/core';
import React from 'react';

import TextInput from '../Text';

const EstimationInput = ({ estimate, ...restProps }) => (
  <div style={{ display: 'flex', width: '100%' }}>
    <TextInput {...restProps} />
    <Button
      variant="outlined"
      style={{ height: 56 }}
      onClick={() => restProps.onChange({ target: { value: String(estimate === 'н/д' ? '' : estimate) } })}
    >
      {estimate}
    </Button>
  </div>
);

export default EstimationInput;
