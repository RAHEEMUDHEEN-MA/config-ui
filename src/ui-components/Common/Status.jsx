import React from 'react';
import { Box } from '@mui/material';
import { useTheme, alpha } from '@mui/material/styles';

const Status = ({ status }) => {
  const theme = useTheme();

  const getStatusColor = (currentStatus) => {
    switch (currentStatus?.toLowerCase()) {
      case 'in progress':
        return theme.palette.status?.inprogress || theme.palette.warning.main;
      case 'rejected':
        return theme.palette.status?.reject || theme.palette.error.main;
      case 'created':
        return theme.palette.status?.created || theme.palette.info.main;
      case 'submitted':
        return theme.palette.status?.submitted || theme.palette.primary.main;
      case 'active':
        return theme.palette.status?.active || theme.palette.success.main;
      case 'disabled':
      case 'inactive':
        return theme.palette.grey[500];
      default:
        return theme.palette.status?.default || theme.palette.grey[500];
    }
  };

  const color = getStatusColor(status);

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4px 12px',
        backgroundColor: alpha(color, 0.12),
        color: color,
        textTransform: 'capitalize',
        borderRadius: '999px',
        fontSize: '0.8125rem',
        fontWeight: 500,
        fontFamily: theme.palette.fontFamily
      }}
    >
      {status || 'NA'}
    </Box>
  );
};

export default Status;
