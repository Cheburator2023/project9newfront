import { FormControlLabel, Checkbox, FormGroup, Typography } from '@material-ui/core';
import moment from 'moment';
import React from 'react';
import useSWR from 'swr';

import query from './query';

import InputEl from '../../../shared/Form/Input';
import DateInput from '../../../shared/Form/Input/Date';
import t from '../../../utils/translator/translatorFunc';

const statusRegExp = new RegExp('^[?!,.а-яА-ЯёЁ0-9s]* ');

const classificatroMapping = (id) => (artefact) => ({
  id,
  require: artefact.IS_REQUIRED_FLG,
  key: artefact.ARTEFACT_ID,
  tech: artefact.ARTEFACT_TECH_LABEL,
  label: artefact.ARTEFACT_DESC,
  helperText: artefact.ARTEFACT_LABEL,
  type: artefact.ARTEFACT_TYPE_DESC,
  is_class_flg: 1,
  values: artefact.VALUES.map((item) => ({
    label: item.ARTEFACT_VALUE,
    value: item.ARTEFACT_VALUE_ID,
    parent: item.ARTEFACT_PARENT_VALUE_ID,
  })),
});

const Params = ({ params, onChange }) => {
  const { data, error } = useSWR(query);

  if (!data) return <div>Loading ...</div>;
  const { classificators, status } = data;

  const product_and_scope_id_filter = classificatroMapping('product_and_scope_id_filter')(
    classificators.find((a) => Number(a.ARTEFACT_ID) === 57),
  );
  product_and_scope_id_filter.value = params.product_and_scope_id_filter;
  product_and_scope_id_filter.onChange = (e) => {
    onChange({
      ...params,
      product_and_scope_id_filter: e.target.value,
    });
  };

  const model_type_id_filter = classificatroMapping('model_type_id_filter')(
    classificators.find((a) => Number(a.ARTEFACT_ID) === 173),
  );

  model_type_id_filter.value = params.model_type_id_filter;
  model_type_id_filter.onChange = (e) => {
    onChange({
      ...params,
      model_type_id_filter: e.target.value,
    });
  };

  const val_type_filter = ['Первичная валидация', 'Плановая валидация', 'Нет данных'];

  const val_results_filter = ['Выявлены отклонения при валидации', 'Валидация пройдена успешно', 'Нет данных'];

  return (
    <div style={{ marginBottom: 30 }}>
      <DateInput
        label="Начало периода"
        helperText=""
        id="start_date"
        onChange={(e) =>
          onChange({
            ...params,
            rep_date_from: e.target.value,
          })
        }
        minDateOff
        value={params.rep_date_from}
      />
      <DateInput
        label="Конец периода"
        helperstatusText=""
        id="end_date"
        onChange={(e) =>
          onChange({
            ...params,
            rep_date_to: e.target.value,
          })
        }
        minDateOff
        value={params.rep_date_to}
      />
      <InputEl inputProps={product_and_scope_id_filter} />
      <InputEl inputProps={model_type_id_filter} />
      <Typography color="textSecondary">Статус модели</Typography>
      <FormGroup row style={{ margin: `10px 0` }}>
        {status.map((v) => (
          <FormControlLabel
            key={v}
            control={
              <Checkbox
                checked={params.status_filter.includes(v)}
                onChange={(e) => {
                  if (params.status_filter.includes(v)) {
                    return onChange({
                      ...params,
                      status_filter: params.status_filter.filter((item) => item !== v),
                    });
                  }
                  return onChange({
                    ...params,
                    status_filter: params.status_filter.concat([v]),
                  });
                }}
                name={v}
                color="primary"
              />
            }
            label={statusRegExp.test(v) ? v : t(`bpmn.steps.${v}`)}
          />
        ))}
      </FormGroup>

      <Typography color="textSecondary">Тип последней валидации</Typography>
      <FormGroup row style={{ margin: `10px 0` }}>
        {val_type_filter.map((v) => (
          <FormControlLabel
            key={v}
            control={
              <Checkbox
                checked={params.val_type_filter.includes(v)}
                onChange={(e) => {
                  if (params.val_type_filter.includes(v)) {
                    return onChange({
                      ...params,
                      val_type_filter: params.val_type_filter.filter((item) => item !== v),
                    });
                  }
                  return onChange({
                    ...params,
                    val_type_filter: params.val_type_filter.concat([v]),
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

      <Typography color="textSecondary">Результаты последней валидации</Typography>
      <FormGroup row>
        {val_results_filter.map((v) => (
          <FormControlLabel
            key={v}
            control={
              <Checkbox
                checked={params.val_results_filter.includes(v)}
                onChange={(e) => {
                  if (params.val_results_filter.includes(v)) {
                    return onChange({
                      ...params,
                      val_results_filter: params.val_results_filter.filter((item) => item !== v),
                    });
                  }
                  return onChange({
                    ...params,
                    val_results_filter: params.val_results_filter.concat([v]),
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
    </div>
  );
};

export default Params;
