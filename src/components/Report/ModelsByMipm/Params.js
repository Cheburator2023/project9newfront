import { FormControlLabel, Checkbox, FormGroup } from '@material-ui/core';
import React from 'react';
import useSWR from 'swr';

import query from './query';

const Params = ({ params, onChange }) => {
  const { data, error } = useSWR(query);

  if (!data) return <div>Loading ...</div>;

  const { classificators } = data;
  const artefact = classificators.filter((item) => Number(item.ARTEFACT_ID) === 6)[0];

  return (
    <div style={{ marginBottom: 30, padding: 16, maxHeight: 400, overflowY: 'auto' }}>
      <FormGroup>
        <FormControlLabel
          control={
            <Checkbox
              checked={params.list.length === artefact.VALUES.length}
              onChange={(event, checked) => {
                if (checked) {
                  return onChange({
                    all: true,
                    list: artefact.VALUES.map((v) => v.ARTEFACT_VALUE)
                  });
                }
                onChange({
                  all: true,
                  list: [],
                });
              }}
              name="Все"
              color="primary"
            />
          }
          label="Все"
        />
        {artefact.VALUES.map((v) => (
          <FormControlLabel
            key={v.ARTEFACT_VALUE_ID}
            control={
              <Checkbox
                checked={params.list.includes(v.ARTEFACT_VALUE)}
                onChange={() => {
                  if (params.list.includes(v.ARTEFACT_VALUE))
                    return onChange({
                      all: params.list.length === 1,
                      list: params.list.filter((item) => item !== v.ARTEFACT_VALUE),
                    });
                  onChange({
                    all: params.list.length === artefact.VALUES.length - 1,
                    list: params.list.concat([v.ARTEFACT_VALUE])
                  });
                }}
                name={v.ARTEFACT_VALUE}
                color="primary"
              />
            }
            label={v.ARTEFACT_VALUE}
          />
        ))}
      </FormGroup>
    </div>
  );
};

export default Params;
