import { Button } from '@material-ui/core';
import { Link } from 'react-router-dom';

import useStyles from './styles';

import t from '../../../utils/translator/translatorFunc';

const CustomTabs = ({ value, items, className }) => {
  const classes = useStyles();
  return (
    <div className={`${className} ${classes.root}`}>
      {items.map((item, index) => (
        <Button
          className={`${classes.btn} ${index === value && classes.btnSelected}`}
          key={`menu.sub.item.${item.name}`}
          component={Link}
          to={item.to}
        >
          {t(item.name)}
        </Button>
      ))}
    </div>
  );
};

export default CustomTabs;
