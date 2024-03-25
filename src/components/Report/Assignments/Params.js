import { makeStyles } from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import useSWR from 'swr';

import artefactMapping from './mapping';
import query from './query';

import { withFetch } from '../../../shared/FetchProvider';
import InputEl from '../../../shared/Form/Input';
import DateInput from '../../../shared/Form/Input/Date';

const useStyles = makeStyles((theme) => ({
  root: {
    width: 700,
  },
  container: {
    display: 'flex',
    marginBottom: '20px',
  },
}));

const Params = ({ params, onChange, graphql }) => {
  const classes = useStyles();
  const { data, error } = useSWR(query.input);

  const [artefacts, setArtefacts] = useState(null);

  useEffect(() => data && mapArtefacts(), [data]);

  const mapArtefacts = async () => {
    const mappedArtefacts = await artefactMapping(data, graphql).catch((e) => {
      console.log(e);
    });
    setArtefacts(mappedArtefacts);
  };

  if (!artefacts) return <div>Loading ...</div>;

  const artefactConfig = (name, artefact_id) => {
    const conf = {
      ...artefacts.find((a) => a.key === (artefact_id || name)),
      id: name,
    };
    conf.value = params[name];
    conf.onChange = (e) => {
      onChange({
        ...params,
        [name]: e.target.value,
      });
    };
    return conf;
  };

  return (
    <div className={classes.root}>
      <div className={classes.container}>
        <DateInput
          label="Начало периода"
          helperText="Дата создания поручения"
          id="assignment_date_fltr_from"
          onChange={(e) =>
            onChange({
              ...params,
              assignment_date_fltr_from: e.target.value,
            })
          }
          minDateOff
          value={params.assignment_date_fltr_from}
        />
        <DateInput
          label="Конец периода"
          helperstatusText=""
          id="assignment_date_fltr_to"
          onChange={(e) =>
            onChange({
              ...params,
              assignment_date_fltr_to: e.target.value,
            })
          }
          minDateOff
          value={params.assignment_date_fltr_to}
        />
      </div>
      <div className={classes.container}>
        <DateInput
          label="Начало периода"
          helperText="Первоначальный срок выполнения"
          id="initial_end_date_fltr_from"
          onChange={(e) =>
            onChange({
              ...params,
              initial_end_date_fltr_from: e.target.value,
            })
          }
          minDateOff
          value={params.initial_end_date_fltr_from}
        />
        <DateInput
          label="Конец периода"
          helperstatusText=""
          id="initial_end_date_fltr_to"
          onChange={(e) =>
            onChange({
              ...params,
              initial_end_date_fltr_to: e.target.value,
            })
          }
          minDateOff
          value={params.initial_end_date_fltr_to}
        />
      </div>
      <div className={classes.container}>
        <DateInput
          label="Начало периода"
          helperText="Актуальный срок выполнения"
          id="actual_end_date_fltr_from"
          onChange={(e) =>
            onChange({
              ...params,
              actual_end_date_fltr_from: e.target.value,
            })
          }
          minDateOff
          value={params.actual_end_date_fltr_from}
        />
        <DateInput
          label="Конец периода"
          helperstatusText=""
          id="actual_end_date_fltr_to"
          onChange={(e) =>
            onChange({
              ...params,
              actual_end_date_fltr_to: e.target.value,
            })
          }
          minDateOff
          value={params.actual_end_date_fltr_to}
        />
      </div>
      <InputEl inputProps={artefactConfig('assignment_protocol_details', 676)} />
      <InputEl inputProps={artefactConfig('assignment_uo_name', 677)} />
      <InputEl inputProps={artefactConfig('assignment_uo_question', 678)} />
      <InputEl inputProps={artefactConfig('assignment_department', 679)} />
      <InputEl inputProps={artefactConfig('assignment_contractor', 687)} />
      <InputEl inputProps={artefactConfig('status')} />
      <InputEl inputProps={artefactConfig('model')} />
      <InputEl inputProps={artefactConfig('assignment_model_risk', 685)} />
      <InputEl inputProps={artefactConfig('assignment_risk_type', 686)} />
    </div>
  );
};

export default withFetch(Params);
