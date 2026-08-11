import React from 'react';
import { Divider } from '@mui/material';

const DividerField = React.memo(({ item }) => {
  return (
    <Divider sx={{ marginX: '16px', marginTop: '5px' }} textAlign="left">
      {item?.label}
    </Divider>
  );
});

export default DividerField;
