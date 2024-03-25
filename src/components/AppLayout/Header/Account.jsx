import { makeStyles, alpha } from '@material-ui/core/styles';
import AccountIcon from '@material-ui/icons/AccountCircle';
import React from 'react';
import { Link } from 'react-router-dom';

import { SUM_MF_PREFIX } from '../Layout/constants';

const styles = makeStyles((theme) => ({
  link: {
    textDecoration: 'none',
  },
  container: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    padding: '10px 16px',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.primary.main, 0.15),
    '&:hover': {
      backgroundColor: alpha(theme.palette.primary.main, 0.25),
    },
    marginLeft: 0,
    width: '100%',
    maxWidth: '500px',
    [theme.breakpoints.up('sm')]: {
      width: 'auto',
    },
  },
  icon: {
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fio: {
    paddingLeft: '35px',
    transition: theme.transitions.create('width'),
    color: 'rgba(0, 0, 0, 0.38)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    fontSize: '15px',
  },
}));

const HeaderAccount = ({ user }) => {
  const classes = styles();
  const { family_name, given_name } = user;
  const inputValue = !family_name || !given_name ? 'Загрузка...' : `${family_name} ${given_name}`;
  return (
    <Link to={`${SUM_MF_PREFIX}/account`} className={classes.link}>
      <div className={classes.container}>
        <div className={classes.icon}>
          <AccountIcon />
        </div>
        <div className={classes.fio}>{inputValue}</div>
      </div>
    </Link>
  );
};

export default HeaderAccount;
