import React, { useMemo } from 'react';
import { Diff, Hunk } from 'react-diff-view';
import { generateDiff } from 'utils/diffUtils';
import { Typography, Box, Paper, Grid } from '@mui/material';
// import 'react-copy-to-clipboard';
import 'react-perfect-scrollbar/dist/css/styles.css';
import 'react-diff-view/style/index.css';
// import { useTheme } from '@mui/material/styles';
import ValueRenderer from '../ValueRenderer';

const AuditLogTab = ({ data }) => {
    // const theme = useTheme();
    const { action, before, after } = data || {};

    const diff = useMemo(() => {
        if (!data) return null;
        return generateDiff(before, after);
    }, [data, before, after]);

    const renderFile = ({ oldRevision, newRevision, type, hunks }) => (
        <Diff
            key={`${oldRevision}-${newRevision}`}
            viewType="unified"
            diffType={type}
            hunks={hunks}
        >
            {(hunks) => hunks.map((hunk) => <Hunk key={hunk.content} hunk={hunk} />)}
        </Diff>
    );

    const headerItems = [
        { label: "Date & Time", fieldName: "actedAt", type: "date", size: "sm" },
        { label: "Action", fieldName: "action", type: "text", size: "sm" },
        { label: "Entity", fieldName: "actedOn", type: "text", size: "sm" },
        { label: "Entity ID", fieldName: "entityId", type: "text", size: "sm" },
        { label: "User", fieldName: "createdUser", type: "text", size: "sm" },
    ];

    if (!data) return <Typography>No data available</Typography>;

    return (
        <Box sx={{ p: 2 }}>
            <Paper elevation={0} sx={{ p: 2, mb: 2, border: '1px solid #e0e0e0' }}>
                <Grid container spacing={2}>
                    {headerItems.map((item, index) => (
                        <ValueRenderer
                            key={index}
                            item={item}
                            data={data}
                        />
                    ))}
                </Grid>
            </Paper>

            <Paper elevation={0} sx={{ border: '1px solid #e0e0e0', overflow: 'auto' }}>
                {diff && diff.map(renderFile)}
            </Paper>
        </Box>
    );
};

export default AuditLogTab;