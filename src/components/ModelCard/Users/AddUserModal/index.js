import { Paper, Grid, Button } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import { useState, useEffect } from 'react';

import query from './query';

import { withFetch } from '../../../../shared/FetchProvider';
import DbUserInput from '../../../../shared/Form/Input/DbUser';
import Dropdown from '../../../../shared/Form/Input/Dropdown';
import UserInput from '../../../../shared/Form/Input/User';
import Modal from '../../../../shared/Modal';
import t from '../../../../utils/translator/translatorFunc';

const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(4),
    width: 500,
  },
  btn: {
    marginLeft: theme.spacing(2),
  },
}));

const AddUserModal = ({ open, handleClose, graphql, model }) => {
  const classes = useStyles();
  const [context, setContext] = useState(open);

  useEffect(() => setContext(open), [open]);

  const [newUser, setNewUser] = useState(null);

  const handleAdd = async () => {
    if (!newUser) return;
    const addStatus = await graphql({
      query,
      vars: {
        model,
        user: { ...newUser, group: newUser.group ?? context },
      },
    });
    if (addStatus.addUser) handleClose();
  };
  return (
    <Modal open={Boolean(open)} handleClose={handleClose}>
      <Paper className={classes.root}>
        {!['business_customer', 'mipm', 'release_manager'].includes(open) && (
          <div style={{ marginBottom: 16 }}>
            <Dropdown
              id="role"
              label="Выбрать группу пользователей"
              value={context}
              onChange={(e) => setContext(e.target.value)}
              values={[
                { label: t(`user.${open}`), value: open },
                { label: t(`user.${open}_lead`), value: `${open}_lead` },
              ]}
            />
          </div>
        )}
        {['business_customer'].includes(open) && (
          <DbUserInput
            context={[context]}
            label={`Добавить ответсвенного ${t(`user.${open}`)}`}
            helperText={`Пользователи группы ${t(`user.${open}`)}`}
            id="user"
            onChange={(e) => setNewUser(e)}
            value=""
            custom
          />
        )}
        {!['business_customer'].includes(open) && (
          <UserInput
            context={[context]}
            label={`Добавить ответсвенного ${t(`user.${open}`)}`}
            helperText={`Пользователи группы ${t(`user.${open}`)}`}
            id="user"
            onChange={(e) => setNewUser(e)}
            value=""
            custom
          />
        )}
        <Grid container justifyContent="space-between">
          <Button variant="outlined" onClick={handleAdd}>
            Добавить
          </Button>
          <Button className={classes.btn} variant="contained" color="secondary" onClick={handleClose}>
            Закрыть
          </Button>
        </Grid>
      </Paper>
    </Modal>
  );
};

export default withFetch(AddUserModal);
