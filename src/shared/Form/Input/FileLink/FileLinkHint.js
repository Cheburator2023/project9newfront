import { IconButton, Tooltip } from '@material-ui/core';
import { Info } from '@material-ui/icons';
import { useState, useEffect } from 'react';

const Hint = ({ title = 'Здесь должна быть подсказка', errors, isValue }) => {
  const [openHint, setOpenHint] = useState(false);

  useEffect(() => {
    if (errors && isValue) setOpenHint(true);
  }, [errors, isValue]);

  return (
    <div>
      <Tooltip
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
};

export default Hint;
