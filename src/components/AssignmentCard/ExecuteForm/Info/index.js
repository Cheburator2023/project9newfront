import { Divider, List, ListItem, ListItemText, ListSubheader } from '@material-ui/core';
import React from 'react';

import t from '../../../../utils/translator/translatorFunc';

const assignmentInfo = ['root_assignment_id', 'assignment_text'].map((i) => i.toUpperCase());

const Info = ({ data }) => (
  <List component="div" disablePadding>
    <ListSubheader>Информация о поручении</ListSubheader>
    <Divider />
    {assignmentInfo.map((item) => {
      let value = data[item];

      if (!value)
        value = data.ARTEFACTS.find((a) => a.ARTEFACT_TECH_LABEL.toUpperCase() === item)
          ?.VALUES.map((v) => v.ARTEFACT_VALUE || v.ARTEFACT_ORIGINAL_VALUE || v.ARTEFACT_STRING_VALUE || 'False')
          .join('::');

      return (
        <ListItem key={item} component="div">
          <ListItemText primary={value} secondary={t(`assignment.${item}`)} />
        </ListItem>
      );
    })}
  </List>
);

export default Info;
