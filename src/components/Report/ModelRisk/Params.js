import { Checkbox, FormControlLabel, FormGroup, makeStyles, TextField, Typography } from '@material-ui/core';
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

const mr_sign_ek_filter = ['Да'];

const Params = ({ params, onChange, graphql }) => {
  const classes = useStyles();
  const { data, error } = useSWR(query.input);

  const [artefacts, setArtefacts] = useState(null);

  useEffect(() => {
    if (data) {
      mapArtefacts();
    }
  }, [data]);

  const mapArtefacts = async () => {
    const mappedArtefacts = await artefactMapping(data, graphql).catch((e) => {
      console.log(e);
    });

    setArtefacts(mappedArtefacts);
  };

  if (!artefacts) return <div>Loading ...</div>;

  const textFieldConfig = (name, label) => ({
    variant: 'outlined',
    label,
    id: name,
    value: params[name],
    style: { width: '100%', marginBottom: 20 },
    onChange: (e) =>
      onChange({
        ...params,
        [name]: e.target.value,
      }),
  });

  const numberFieldConfig = (name, label) => ({
    variant: 'outlined',
    InputProps: {
      type: 'number',
    },
    label,
    id: name,
    value: params[name],
    style: { width: '100%', marginBottom: 20 },
    onChange: (e) => {
      const value = parseFloat(e.target.value);
      onChange({
        ...params,
        [name]: Number.isNaN(value) ? null : value,
      });
    },
  });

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
      <InputEl inputProps={artefactConfig('company_group_id_filter', 73)} />
      <InputEl inputProps={artefactConfig('model_type_id_filter', 173)} />
      <TextField {...textFieldConfig('model_tmpl', 'Название Модели / Алгоритма (поиск по паттерну like %%)')} />
      <TextField {...textFieldConfig('model_segment_valid_template', 'Сегмент модели (поиск по паттерну like %%)')} />
      <InputEl inputProps={artefactConfig('root_model_id_filter', 472)} />
      <InputEl inputProps={artefactConfig('SIGN_ADJACENCY_filter', 444)} />
      <InputEl inputProps={artefactConfig('VALIDATION_RESULT_filter', 507)} />
      <InputEl inputProps={artefactConfig('status_filter')} />
      <Typography color="textSecondary">Результат по МР для сегмента (учет PD и LGD)</Typography>
      <div className={classes.container}>
        <TextField {...numberFieldConfig('mr_rate_segment_from', 'От')} />
        <TextField {...numberFieldConfig('mr_rate_segment_to', 'До')} />
      </div>
      <Typography color="textSecondary">Итоговое значение Коэф К-модели и процесса (с учетом устаревания)</Typography>
      <div className={classes.container}>
        <TextField {...numberFieldConfig('mr_ratio_k_final_obsolescence_from', 'От')} />
        <TextField {...numberFieldConfig('mr_ratio_k_final_obsolescence_to', 'До')} />
      </div>
      <div className={classes.container}>
        <DateInput
          label="Начало периода"
          helperText="Проведение последней валидации/ре-калибровки"
          id="date_KUORR_from"
          onChange={(e) =>
            onChange({
              ...params,
              date_KUORR_from: e.target.value,
            })
          }
          minDateOff
          value={params.date_KUORR_from}
        />
        <DateInput
          label="Конец периода"
          helperstatusText=""
          id="date_KUORR_to"
          onChange={(e) =>
            onChange({
              ...params,
              date_KUORR_to: e.target.value,
            })
          }
          minDateOff
          value={params.date_KUORR_to}
        />
      </div>
      <Typography color="textSecondary">Использование для расчета ЭК</Typography>
      <FormGroup row style={{ margin: `10px 0 15px 0` }}>
        {mr_sign_ek_filter.map((v) => (
          <FormControlLabel
            key={v}
            control={
              <Checkbox
                checked={params.mr_sign_ek_filter.includes(v)}
                onChange={(e) => {
                  if (params.mr_sign_ek_filter.includes(v)) {
                    return onChange({
                      ...params,
                      mr_sign_ek_filter: params.mr_sign_ek_filter.filter((item) => item !== v),
                    });
                  }
                  return onChange({
                    ...params,
                    mr_sign_ek_filter: params.mr_sign_ek_filter.concat([v]),
                  });
                }}
                name={v}
                color="primary"
              />
            }
            label={v}
          />
        ))}
      </FormGroup>
      <DateInput
        label="Дата среза (отчет выгружается с данными актуальными на указанную дату)"
        helperstatusText=""
        id="slice"
        onChange={(e) =>
          onChange({
            ...params,
            slice: e.target.value,
          })
        }
        minDateOff
        value={params.slice}
      />
    </div>
  );
};

export default withFetch(Params);

