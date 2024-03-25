import { Box, Button, IconButton, LinearProgress, Paper, Tooltip, Typography } from '@material-ui/core';
import { ClearAll, Close, Save } from '@material-ui/icons';
import { Form, Formik } from 'formik';
import React from 'react';
import * as Yup from 'yup';

import makeStyles from './styles';

import Modal from '../../Modal';
import InputField from '../Input';

const ModalForm = ({
  fields,
  initialValues,
  validationSchema,
  handleSubmit = () => {},
  handleSave = () => {},
  handleClose = () => {},
  handleValidate = () => {},
  open,
  headMessage,
  submitButtonMessage = 'Сохранить',
  loadingMessage = 'Сохранение изменений',
  errorMessage = 'Ошибка сохранения изменений',
  enableSave = false,
  disable,
}) => {
  const classes = makeStyles();

  return (
    <Modal open={open} handleClose={handleClose} disableEscape={disable}>
      <Paper>
        <Formik
          initialValues={initialValues}
          validationSchema={Yup.object(validationSchema)}
          onSubmit={(v, a) => handleSubmit(v, a, fields)}
          validate={handleValidate}
        >
          {({ values, touched, errors, setFieldValue, submitForm, resetForm, status, handleBlur, setStatus }) => (
            <div className={classes.root}>
              <div className={classes.action}>
                <div className={classes.form}>
                  {headMessage && (
                    <Box fontWeight="fontWeightBold" fontSize="body1.fontSize">
                      {headMessage}
                    </Box>
                  )}
                </div>
                <div className={classes.grow} />
                {enableSave && (
                  <Tooltip title="Сохранить заполненные поля">
                    <IconButton onClick={() => handleSave(values, { setStatus }, fields)} disabled={disable}>
                      <Save />
                    </IconButton>
                  </Tooltip>
                )}
                <Tooltip title="Сбросить форму">
                  <IconButton onClick={resetForm} disabled={disable}>
                    <ClearAll />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Закрыть окно">
                  <IconButton onClick={handleClose} disabled={disable}>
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
                  inputProps.disabled = disable;
                  return <InputField key={inputProps.id} inputProps={inputProps} />;
                })}
                {status === 'loading' && (
                  <div>
                    <Typography>{loadingMessage}</Typography>
                    <LinearProgress />
                  </div>
                )}
                {status === 'error' && <Typography gutterBottom>{errorMessage}</Typography>}
                {!['loading', 'complete', 'error'].includes(status) && <Typography gutterBottom>{status}</Typography>}
                {!disable && (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    {status !== 'complete' && (
                      <>
                        <Button variant="contained" color="primary" style={{ width: '40%' }} onClick={submitForm}>
                          {submitButtonMessage}
                        </Button>
                        <Button
                          variant="contained"
                          color="secondary"
                          style={{ width: '40%' }}
                          onClick={() => {
                            resetForm();
                            handleClose();
                          }}
                        >
                          Отменить
                        </Button>
                      </>
                    )}
                    {status === 'complete' && (
                      <Button
                        variant="contained"
                        color="primary"
                        style={{ width: '100%' }}
                        onClick={() => {
                          resetForm();
                          handleClose();
                        }}
                      >
                        Завершить
                      </Button>
                    )}
                  </div>
                )}
              </Form>
            </div>
          )}
        </Formik>
      </Paper>
    </Modal>
  );
};

export default (props) => props.open && <ModalForm {...props} />;
