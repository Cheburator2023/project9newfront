import { InputAdornment, IconButton, Tooltip } from '@material-ui/core';
import { Info } from '@material-ui/icons';
import React from 'react';

const Hint = ({ title = 'Здесь должна быть подсказка', select = null }) => {
  const [openHint, setOpenHint] = React.useState(false);

  if (select) {
    return (
      <div>
        <Tooltip
          data-test-id="fieldHint"
          onClose={() => setOpenHint(null)}
          placement="top-start"
          open={openHint}
          disableFocusListener
          disableHoverListener
          disableTouchListener
          title={
            <div
              style={{
                fontWeight: 300,
                fontSize: 18,
                width: '100%',
                maxWidth: 500,
                padding: 8,
                lineHeight: 1.5,
                wordSpacing: 1,
              }}
              dangerouslySetInnerHTML={{ __html: title }}
            />
          }
        >
          <IconButton onClick={() => setOpenHint(!openHint)}>
            <Info />
          </IconButton>
        </Tooltip>
      </div>
    );
  }

  return (
    <InputAdornment position="end">
      <Tooltip
        onClose={() => setOpenHint(null)}
        open={openHint}
        disableFocusListener
        disableHoverListener
        disableTouchListener
        title={<div style={{ fontWeight: 300 }} dangerouslySetInnerHTML={{ __html: title }} />}
      >
        <IconButton onClick={() => setOpenHint(!openHint)}>
          <Info />
        </IconButton>
      </Tooltip>
    </InputAdornment>
  );
};

export default Hint;
