import { useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';

const AppVersionFooter = () => {
  const [versionLabel, setVersionLabel] = useState('version unavailable');

  useEffect(() => {
    let mounted = true;

    const loadMeta = async () => {
      try {
        const response = await fetch('/meta.json', { cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`Unable to fetch meta.json: ${response.status}`);
        }

        const meta = await response.json();
        if (!mounted) return;

        const version = meta?.version || 'unknown';
        const commit = meta?.commit ? ` ${meta.commit}` : '';
        setVersionLabel(`${version}`);
      } catch (error) {
        if (mounted) {
          setVersionLabel('version unavailable');
        }
      }
    };

    loadMeta();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <Box sx={{ pt: 3, pb: 1 }}>
      <Typography variant="caption" color="text.secondary">
        Version: {versionLabel}
      </Typography>
    </Box>
  );
};

export default AppVersionFooter;
