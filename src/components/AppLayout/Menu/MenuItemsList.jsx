import { List, ListItem, ListItemIcon, ListItemText } from '@material-ui/core';
import { makeStyles, alpha } from '@material-ui/core/styles';

import {
  Home,
  Notifications,
  Folder,
  Apps,
  PowerOff,
  AccountCircle,
  Settings,
  Build,
  Report,
  LinearScale,
  ArrowForward,
  Assignment,
  Functions,
} from '@material-ui/icons';
import React from 'react';
import { useLocation, Link } from 'react-router-dom';

import t from '../../../utils/translator/translatorFunc';

import { SUM_MF_PREFIX } from '../Layout/constants';

const useStyles = makeStyles((theme) => ({
  root: {
    color: theme.palette.primary.contrastText,
    '&$selected': {
      background: theme.palette.secondary.main,
      backgroundColor: theme.palette.secondary.main,
      '&:hover': {
        background: alpha(theme.palette.secondary.main, 0.5),
        backgroundColor: alpha(theme.palette.secondary.main, 0.5),
      },
    },
  },
  selected: {},
}));

const MenuItemIcon = ({ name }) => {
  switch (name) {
    case 'menu.task':
      return <Notifications style={{ fill: '#ffffff' }} />;
    case 'menu.model':
      return <Folder style={{ fill: '#ffffff' }} />;
    case 'menu.registry':
      return <Apps style={{ fill: '#ffffff' }} />;
    case 'menu.account':
      return <AccountCircle style={{ fill: '#ffffff' }} />;
    case 'menu.settings':
      return <Settings style={{ fill: '#ffffff' }} />;
    case 'menu.admin':
      return <Build style={{ fill: '#ffffff' }} />;
    case 'menu.logout':
      return <PowerOff style={{ fill: '#ffffff' }} />;
    case 'menu.report':
      return <Report style={{ fill: '#ffffff' }} />;
    case 'menu.scale':
      return <LinearScale style={{ fill: '#ffffff' }} />;
    case 'menu.kab_val':
      return <ArrowForward style={{ fill: '#ffffff' }} />;
    case 'menu.assignment':
      return <Assignment style={{ fill: '#ffffff' }} />;
    case 'menu.coefficient_m':
      return <Functions style={{ fill: '#ffffff' }} />;
    default:
      return <Home style={{ fill: '#ffffff' }} />;
  }
};

const MenuItemsList = ({ items = [] }) => {
  const classes = useStyles();
  const { pathname } = useLocation();

  return (
    <List component="div">
      {items.map((item, idx) => {
        const itemProps = {
          component: item.component || Link,
          [item.component ? 'href' : 'to']: `${SUM_MF_PREFIX}${item.to}`,
        };

        if (item.component) itemProps.target = '_blank';

        const selected = new RegExp(`^${SUM_MF_PREFIX}${item.to}`).test(pathname) && item.name !== 'menu.kab_val';

        return (
          <ListItem
            {...itemProps}
            button
            key={idx}
            selected={selected}
            classes={{
              root: classes.root,
              selected: classes.selected,
            }}
          >
            <ListItemIcon>
              <MenuItemIcon name={item.name} />
            </ListItemIcon>
            <ListItemText
              primary={t(item.name)}
              classes={{
                root: classes.root,
              }}
            />
          </ListItem>
        );
      })}
    </List>
  );
};

export default MenuItemsList;

