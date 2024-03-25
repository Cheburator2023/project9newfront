import { Button, Grid, Paper } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';

import Modal from '../../../../shared/Modal';

const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(4),
    width: 500,
  },
}));

const AcceptActionModal = ({ open, handleAccept, handleReject }) => {
  const classes = useStyles();

  return (
    <Modal open={Boolean(open)}>
      <Paper className={classes.root}>
        <Grid container justifyContent="space-between">
          <Button variant="outlined" onClick={handleAccept}>
            Вывести из эксплуатации
          </Button>
          <Button variant="contained" color="secondary" onClick={handleReject}>
            Закрыть
          </Button>
        </Grid>
      </Paper>
    </Modal>
  );
};

export default AcceptActionModal;
