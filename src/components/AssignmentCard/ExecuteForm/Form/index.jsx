import { Button, IconButton, LinearProgress, Tooltip, Typography } from '@material-ui/core';
import { Close, ClearAll, Save } from '@material-ui/icons';
import { Form, Formik } from 'formik';
import React from 'react';
import * as Yup from 'yup';

import useStyles from './styles';

import InputField from '../../../../shared/Form/Input';

const ExecuteForm = ({
  initialValues,
  validationSchema,
  fields,
  handleSubmit = () => {},
  handleSave = () => {},
  handleClose = () => {},
  handleFullExecute = () => {},
  disabled,
}) => {
  const classes = useStyles();

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={Yup.object(validationSchema)}
      validate={(v) => {
        const patternFields = fields.filter((f) => f.pattern);
        const errors = patternFields.reduce((prev, f) => {
          const { id, type, pattern } = f;
          const reg = new RegExp(pattern);
          const val = v[id];
          if (type === 'link' && val && !reg.test(val)) prev[id] = 'Неверный формат';

          return prev;
        }, {});
        return errors;
      }}
      onSubmit={(v, a) => handleSubmit(v, a, fields)}
    >
      {({ values, touched, errors, setFieldValue, submitForm, resetForm, status, handleBlur, setStatus }) => (
        <div className={classes.root}>
          <div className={classes.action}>
            <div className={classes.grow} />
            <Tooltip title="Сохранить заполненные поля">
              <IconButton onClick={() => handleSave(values, { setStatus }, fields)} disabled={disabled}>
                <Save />
              </IconButton>
            </Tooltip>
            <Tooltip title="Сбросить форму">
              <IconButton onClick={resetForm} disabled={disabled}>
                <ClearAll />
              </IconButton>
            </Tooltip>
            <Tooltip title="Закрыть окно">
              <IconButton onClick={handleClose} disabled={disabled}>
                <Close />
              </IconButton>
            </Tooltip>
          </div>
          <Form className={classes.form}>
            {fields.map((inputProps) => {
              inputProps.value = values[inputProps.id];
              inputProps.onChange = (e) => {
                setFieldValue(inputProps.id, e.target.value);
              };
              inputProps.onBlur = handleBlur;
              inputProps.touched = touched[inputProps.id];
              inputProps.errors = errors[inputProps.id];
              inputProps.disabled = disabled;
              return <InputField key={inputProps.id} inputProps={inputProps} />;
            })}
            {status === 'loading' && (
              <div>
                <Typography>Выполнение</Typography>
                <LinearProgress />
              </div>
            )}
            {['upload', 'save'].includes(status) && (
              <div>
                {status === 'upload' && <div>Загрузка файлов</div>}
                {status === 'save' && <div>Запись в БД</div>}
                <LinearProgress />
              </div>
            )}
            {['error'].includes(status) && <Typography gutterBottom>Ошибка загрузки</Typography>}
            {!disabled && (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                {status !== 'complete' && (
                  <>
                    <Button variant="contained" color="secondary" className={classes.btn} onClick={submitForm}>
                      {`Завершить со статусом "Выполненно частично"`}
                    </Button>
                    <Button
                      variant="contained"
                      color="primary"
                      className={classes.btn}
                      onClick={() => {
                        handleFullExecute();
                        submitForm();
                      }}
                    >
                      Завершить выполнение поручения
                    </Button>
                  </>
                )}
              </div>
            )}
          </Form>
        </div>
      )}
    </Formik>
  );
};

export default ExecuteForm;
