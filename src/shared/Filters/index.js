import { Button, Paper, Typography } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { useState } from 'react';

import InputField from '../Form/Input';
import Modal from '../Modal';

// import { classificatorMapping } from '../../components/Assignments/Main/mapping';

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    width: 600,
    padding: theme.spacing(2, 4, 1, 3),
  },
  filter: {
    maxHeight: 'calc(100vh - 150px)',
    overflowY: 'auto',
    padding: theme.spacing(1, 0, 0, 0),
  },
  filterChouse: {
    maxHeight: 'calc(100vh - 150px)',
    overflowY: 'auto',
    padding: theme.spacing(0, 1),
  },
  title: {
    marginBottom: theme.spacing(2),
  },
  trasfer: {
    margin: theme.spacing(0, 1),
    display: 'flex',
    alignItems: 'center',
  },
  btn: {
    width: '100%',
  },
}));

const Filters = ({ open, handleClose, data, chosenFilters = {}, setChosenFilters = () => {} }) => {
  const classes = useStyles();
  const [currentValue, setCurrentValue] = useState(chosenFilters);

  return (
    <Modal open={open} handleClose={handleClose}>
      <Paper>
        <div className={classes.root}>
          <div style={{ width: '100%' }}>
            <Typography className={classes.title} variant="caption" component="div">
              Фильтры
            </Typography>
            <div className={classes.filter}>
              {data.map((f) => {
                f.value = currentValue[f.key] || [];
                f.onChange = (e) => {
                  setCurrentValue({
                    ...currentValue,
                    [f.key]: e.target.value,
                  });
                };
                return <InputField key={f.id} inputProps={f} />;
              })}
            </div>
          </div>
        </div>
        <Button
          className={classes.btn}
          onClick={() => {
            setChosenFilters(currentValue);
            handleClose();
          }}
        >
          Применить Фильтры
        </Button>
      </Paper>
    </Modal>
  );
};

export default Filters;
