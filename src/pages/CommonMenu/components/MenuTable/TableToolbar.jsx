import React, { lazy } from 'react';
import { Grid, Button, Badge } from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import SortIcon from '@mui/icons-material/Sort';
import Loadable from 'components/Loadable';
import CreateDataButton from '../Buttons/CreateDataButton';
import SortPopover from './SortPopover';

const FilterPopover = Loadable(lazy(() => import('../FilterPopover')));


const TableToolbar = ({
    filterables,
    sortables,
    createForm,
    filterState,
    sortState,
    columns,
    filteritems,
    onRefresh
}) => {
    const {
        anchorElFilter,
        filters,
        activeFilterCount,
        handleOpenFilterPopover,
        handleCloseFilterPopover,
        handleFilterByChange,
        handleOperatorChange,
        handleFilterValueChange,
        addNewFilter,
        removeFilter,
        clearFilters,
        handleFilterApply,
        handleDropDownDataFetch
    } = filterState;

    const {
        anchorElSort,
        sortField,
        sortOrder,
        handleOpenSortPopover,
        handleCloseSortPopover,
        handleSortChange
    } = sortState;

    const hasSortables = sortables?.filter((col) => col.isSortable).length > 0;

    return (
        <Grid
            item
            xs={12}
            sm={6}
            md={7}
            sx={{
                display: 'flex',
                justifyContent: { xs: 'flex-start', sm: 'flex-end' },
                alignItems: 'center',
                minWidth: { xs: '100%', sm: 'auto' }
            }}
        >
            <Grid
                container
                spacing={{ xs: 1, sm: 1.5 }}
                direction="row"
                justifyContent={'flex-end'}
                sx={{
                    flexWrap: 'nowrap',
                    width: { xs: '100%', sm: 'auto' }
                }}
            >


                {/* Filter Button */}
                <Grid item>
                    <Badge
                        color="primary"
                        badgeContent={activeFilterCount}
                        invisible={activeFilterCount === 0}
                    >
                        {filterables && filterables?.length > 0 && (
                            <Button
                                variant="outlined"
                                onClick={handleOpenFilterPopover}
                                sx={{
                                    padding: { xs: '6px 12px', sm: '6px 16px' },
                                    fontSize: '0.875rem',
                                    textTransform: 'none',
                                    fontWeight: 500,
                                    borderRadius: '999px',
                                    color: 'brand.textMuted',
                                    borderColor: 'brand.borderHover',
                                    backgroundColor: 'brand.surface',
                                    boxShadow: 'none',
                                    height: { xs: '40px', sm: '42px' },
                                    '&:hover': {
                                        backgroundColor: '#f8fafc',
                                        borderColor: '#94a3b8'
                                    }
                                }}
                            >
                                <FilterListIcon sx={{ fontSize: '1.25rem', mr: 0.5, color: '#64748b' }} /> Filter
                            </Button>
                        )}
                    </Badge>
                    {anchorElFilter && filterables && filterables?.length > 0 && (
                        <FilterPopover
                            anchorEl={anchorElFilter}
                            filters={filters}
                            columns={filteritems || columns}
                            handleClose={handleCloseFilterPopover}
                            handleFilterByChange={handleFilterByChange}
                            handleOperatorChange={handleOperatorChange}
                            handleFilterValueChange={handleFilterValueChange}
                            addNewFilter={addNewFilter}
                            removeFilter={removeFilter}
                            clearFilters={clearFilters}
                            hanldeFilterApply={handleFilterApply}
                            hanldeDropDownDatafetch={handleDropDownDataFetch}
                            filterables={filterables || []}
                        />
                    )}
                </Grid>

                {/* Sort Button */}
                {hasSortables && (
                    <Grid item>
                        <Badge
                            color="primary"
                            badgeContent={1}
                            invisible={sortField == null}
                        >
                            <Button
                                variant="outlined"
                                onClick={handleOpenSortPopover}
                                sx={{
                                    padding: { xs: '6px 12px', sm: '6px 16px' },
                                    fontSize: '0.875rem',
                                    textTransform: 'none',
                                    fontWeight: 500,
                                    borderRadius: '999px',
                                    color: 'brand.textMuted',
                                    borderColor: 'brand.borderHover',
                                    backgroundColor: 'brand.surface',
                                    boxShadow: 'none',
                                    height: { xs: '40px', sm: '42px' },
                                    ml: { xs: 0 },
                                    '&:hover': {
                                        backgroundColor: '#f8fafc',
                                        borderColor: '#94a3b8'
                                    }
                                }}
                            >
                                <SortIcon sx={{ fontSize: '1.25rem', mr: 0.5, color: '#64748b' }} /> Sort
                            </Button>
                        </Badge>
                        <SortPopover
                            anchorEl={anchorElSort}
                            onClose={handleCloseSortPopover}
                            sortables={sortables}
                            sortField={sortField}
                            sortOrder={sortOrder}
                            onSortChange={handleSortChange}
                        />
                    </Grid>
                )}

                {/* Create Data Button */}
                {createForm?.isCreatable &&
                    <Grid item>
                        <CreateDataButton createForm={createForm} onRefresh={onRefresh} />
                    </Grid>
                }
            </Grid>
        </Grid>
    );
};

export default TableToolbar;
