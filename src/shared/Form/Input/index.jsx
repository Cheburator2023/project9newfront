import { makeStyles } from '@material-ui/styles';
import React from 'react';

import BooleanInput from './Boolean';
import DateInput from './Date';
import DateIsoInput from './DateIso';
import DbUserInput from './DbUser';
import DropdownInput from './Dropdown';
import EstimationInput from './Estimation';
import FileInput from './FileInput';
import FileLinkInput from './FileLink';
import FrameInput from './Frame';
import InputSearchDropdown from './InputSearchDropdown';
import LinkInput from './Link';
import ModelInput from './Model';
import ModelAssignmentInput from './ModelAssignment';
import ModelFormInput from './ModelForm';
import ModelListInput from './ModelList';
import MultiTreeInput from './MultiTree';
import MultiTreeReport from './MultiTreeReport';
import RFDInput from './RFD';
import Table from './RangTable';
import RetroDate from './Retro';
import TextInput from './Text';
import TextWithDefault from './TextWIthDefault';
import TreeInput from './Tree';
import UserInput from './User';

const useStyles = makeStyles((theme) => ({
  root: {
    marginBottom: ({ disableMargin }) => (disableMargin ? 0 : theme.spacing(2)),
    width: '100%',
  },
  require: {
    color: theme.palette.error.main,
    fill: theme.palette.error.main,
  },
}));

const Input = (props) => {
  const { classes, inputProps } = props;
  let input = null;
  const requireClass = classes.require;

  switch (inputProps.type) {
    case 'file_object_storage':
    case 'file_git':
    case 'file_nexus':
    case 'file':
      input = <FileInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'frame':
      input = <FrameInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'file_link':
      input = <FileLinkInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'link':
      input = <LinkInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'dbuser':
      input = <DbUserInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'user':
    case 'users':
      input = <UserInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'dropdown':
      if (inputProps.is_class_flg === 1) input = <TreeInput {...inputProps} requireClass={requireClass} />;
      else input = <DropdownInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'multi-dropdown-report':
      input = <MultiTreeReport {...inputProps} requireClass={requireClass} />;
      break;
    case 'multi-dropdown':
      if (inputProps.multi) input = <MultiTreeInput {...inputProps} requireClass={requireClass} />;
      else input = <TreeInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'retro-date':
      input = <RetroDate {...inputProps} requireClass={requireClass} />;
      break;
    case 'date':
      input = <DateInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'date_iso8601':
      input = <DateIsoInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'boolean':
      input = <BooleanInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'RangTable':
      input = <Table {...inputProps} />;
      break;
    case 'type_model':
      input = <ModelInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'model-form':
      input = <ModelFormInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'model-list':
      input = <ModelListInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'model-assignment':
      input = <ModelAssignmentInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'estimation':
      input = <EstimationInput {...inputProps} requireClass={requireClass} />;
      break;
    case 'input-search-dropdown':
      input = <InputSearchDropdown {...inputProps} requireClass={requireClass} />;
      break;
    case 'rfd':
      input = <RFDInput {...inputProps} requireClass={requireClass} />;
      break;
    default:
      if (inputProps.id_default_value_flg) input = <TextWithDefault {...inputProps} requireClass={requireClass} />;
      else input = <TextInput {...inputProps} requireClass={requireClass} />;
      break;
  }
  return <div className={classes.root}>{input}</div>;
};

export default (props) => {
  const { disableMargin } = props;
  const classes = useStyles({ disableMargin });

  return <Input {...props} classes={classes} />;
};
