import React from 'react';
import {
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    // Skeleton,
    LinearProgress,
} from '@mui/material';
// import CellDataRenderer from 'ui-component/CellDataRenderer';
// import LoadingLottie from 'ui-component/LoadingLottie';
// import NoDataLottie from 'ui-component/NoDataLottie';
import CellDataRenderer from '../CellDataRenderer/index';
// import Loading from 'ui-components/Common/LoadingData/Loading';
import NOdataFound from 'ui-components/Common/NoData/NoDataFound';
import Loader from 'ui-components/Common/Loader';

const DataTable = ({
    columns,
    tableData,
    loading,
    onRowClick,
    searchTerm,
    searchField,
    showIndex = false,
    currentPage = 1,
    pageSize = 20
}) => {

    const filteredColumns = columns?.filter((column) => column?.hidden !== true);

    return (
        <TableContainer
            sx={{
                height: '100%',
                overflowY: 'auto',
                borderRadius: '16px',
                boxShadow: 'none',
                border: '1px solid',
                borderColor: 'brand.border',
                backgroundColor: 'brand.surface',
                '&::-webkit-scrollbar': {
                    width: '6px',
                    height: '6px',
                },
                '&::-webkit-scrollbar-track': {
                    borderRadius: '10px',
                    backgroundColor: 'rgba(0,0,0,0.02)',
                },
                '&::-webkit-scrollbar-thumb': {
                    backgroundColor: 'rgba(0,0,0,0.15)',
                    borderRadius: '10px',
                    '&:hover': {
                        backgroundColor: 'rgba(0,0,0,0.25)',
                    }
                },
            }}
            component={Paper}
            elevation={0}
        >
            {loading && tableData?.length > 0 && <LinearProgress sx={{ width: '100%' }} />}
            <Table stickyHeader sx={{ minWidth: 650, borderCollapse: 'separate', borderSpacing: 0 }} aria-label="dynamic table">
                <TableHead>
                    <TableRow>
                        {showIndex && (
                            <TableCell align="center" sx={{
                                zIndex: 1,
                                width: '75px',
                                minWidth: '75px',
                                maxWidth: '75px',
                                backgroundColor: 'brand.surface',
                                color: 'brand.textLightMuted',
                                fontWeight: 500,
                                textTransform: 'none',
                                fontSize: '0.8125rem',
                                borderBottom: '1px solid',
                                borderBottomColor: 'brand.background',
                                padding: '16px',
                            }}>
                                S.No
                            </TableCell>
                        )}
                        {filteredColumns?.map((column, index) => (
                            <TableCell key={index} align={column.align || 'left'} sx={{
                                zIndex: 1,
                                minWidth: column.minWidth || '135px',
                                textAlign: column.type == "cash" ? "right" : "",
                                backgroundColor: 'brand.surface',
                                color: 'brand.textLightMuted',
                                fontWeight: 500,
                                textTransform: 'none',
                                fontSize: '0.8125rem',
                                borderBottom: '1px solid',
                                borderBottomColor: 'brand.background',
                                padding: '16px',
                            }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, justifyContent: column.align === 'center' ? 'center' : (column.type === 'cash' || column.align === 'right' ? 'flex-end' : 'flex-start') }}>
                                    {column.label}
                                </Box>
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>

                <TableBody>
                    {loading && tableData?.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={filteredColumns?.length + (showIndex ? 1 : 0)} sx={{ border: 'none', padding: 0 }}>
                                <Loader />
                            </TableCell>
                        </TableRow>
                    ) : (
                        tableData?.length > 0 && (
                            tableData?.map((row, rowIndex) => (
                                <TableRow
                                    key={row.id || `row-${rowIndex}`}
                                    sx={{
                                        transition: 'background-color 0.2s ease',
                                        '& td': {
                                            borderBottom: '1px solid',
                                            borderBottomColor: 'brand.background',
                                            padding: '16px',
                                            color: 'brand.textPrimary',
                                            fontSize: '0.875rem',
                                            fontWeight: 500
                                        },
                                        '&:last-child td': { borderBottom: 0 },
                                        '&:hover': {
                                            backgroundColor: 'brand.surfaceHover',
                                        },
                                        cursor: 'pointer',
                                    }}
                                >
                                    {showIndex && (
                                        <TableCell
                                            align="center"
                                            onClick={() => onRowClick(row)}
                                            sx={{
                                                width: '60px',
                                                minWidth: '60px',
                                                maxWidth: '60px',
                                                color: '#94a3b8 !important',
                                                fontWeight: 500
                                            }}
                                        >
                                            {(currentPage - 1) * pageSize + rowIndex + 1}
                                        </TableCell>
                                    )}
                                    {filteredColumns?.map((column, index) => {
                                        return (
                                            <TableCell
                                                onClick={() => onRowClick(row)}
                                                key={`select-${column.id || index}`}
                                                align={column.align || 'left'}
                                                style={{
                                                    maxWidth: column.maxWidth || '150px',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    textAlign: column.type == "cash" ? "right" : "",
                                                    whiteSpace: 'nowrap',
                                                    ...(column.startEclips
                                                        ? {
                                                            direction: 'rtl',
                                                            textAlign: 'left'
                                                        }
                                                        : {})
                                                }}
                                            >
                                                <CellDataRenderer
                                                    column={column}
                                                    row={row}
                                                    searchTerm={searchTerm}
                                                    searchField={searchField}
                                                />
                                            </TableCell>
                                        );
                                    })}
                                </TableRow>
                            ))
                        )
                    )}
                </TableBody>
            </Table>

            {!loading && tableData?.length == 0 && (
                <Box sx={{
                    height: 'calc(100% - 170px)', // Subtracting approximate header height
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <NOdataFound />
                </Box>
            )}
        </TableContainer>
    );
};

export default DataTable;
