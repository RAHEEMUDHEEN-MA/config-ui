import React, { useState, lazy, Suspense, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTheme } from '@emotion/react';

import { Drawer, Button, Box, Grid, Typography, Divider, Tabs, Tab, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { updateCommonMenuDataByID, deleteCommonMenuDataByID } from 'container/commonMenuContainer/slice';
import Loadable from 'components/Loadable';

import { toast } from 'sonner';
import { useFormik } from 'formik';
import { getChangedValues, buildValidationSchema, extractDrawerFields } from 'utils/formValidation';
import { processAutoGenerateMap } from 'utils/processAutoGenerateMap';
import { isFieldEditable } from 'utils/formConfigHelper';
import Status from 'ui-components/Common/Status';
import DeleteConfirmationModal from 'ui-components/Modals/DeleteModal';

import { EditFormRegistry } from '../Forms/FormRegistry';
import CommonErrorFallback from 'ui-components/Common/CommonErrorFallback';

const CommonTab = Loadable(lazy(() => import('../Tabs/CommonTab')));
const AuditLogTab = Loadable(lazy(() => import('../Tabs/AuditLogTab')));

const CommonDrawer = ({ open, selectedRow, menuConfig, handleCloseDrawer, onRefresh }) => {

    const dispatch = useDispatch()
    const theme = useTheme()

    const { dataById } = useSelector((state) => state.commonMenu);

    const { titleField, statusField, priorityField, subtTitle, haveTabs, tabs } = menuConfig?.drawerConfigs;
    const [activeTabIndex, setActiveTabIndex] = useState(0);
    const [activeTab, setActiveTab] = useState(tabs?.[0] || null);
    const [tabMode, setTabMode] = useState('view');
    const [selectedData, setSelectedData] = useState(selectedRow);
    const [validationSchema, setValidationSchema] = useState(null);
    const [initialValue, setInitialValue] = useState(selectedData);
    const [gradientLength, setGradientLength] = useState(0);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);

    const customFormRef = React.useRef(null);
    const CustomEditForm = EditFormRegistry[menuConfig?.drawerConfigs?.editForm?.formId];

    useEffect(() => {
        if (tabs?.length > 0) {
            setActiveTabIndex(0);
            setActiveTab(tabs?.[0] || null);
        } else {
            setActiveTabIndex(0);
            setActiveTab(null);
        }
    }, [tabs]);

    useEffect(() => {
        let newData;
        if (menuConfig?.drawerConfigs?.fetchById && dataById) {
            newData = dataById;
        } else {
            newData = selectedRow;
        }
        setSelectedData(newData);
        setInitialValue(newData);

        setTabMode('view');
        setActiveTabIndex(0);
        setActiveTab(tabs?.[0] || null);

        if (menuConfig?.drawerConfigs) {
            const fields = extractDrawerFields(menuConfig.drawerConfigs);
            const schema = buildValidationSchema(fields);
            setValidationSchema(schema);
        }
    }, [selectedRow, dataById, menuConfig]);

    const drawerTitle = useMemo(() => {
        if (menuConfig?.drawerConfigs?.defaultTitle) {
            return tabMode === 'edit'
                ? `Edit ${menuConfig?.drawerConfigs?.defaultTitle}`
                : `${menuConfig?.drawerConfigs?.defaultTitle} Details`;
        }
        return selectedData?.[titleField] || 'NA';
    }, [menuConfig, tabMode, selectedData, titleField]);

    useEffect(() => {
        const textWidth = drawerTitle.length * 11;
        setGradientLength(textWidth);
    }, [drawerTitle]);


    const isEditable = useMemo(() => {
        if (haveTabs) {
            if (isFieldEditable(activeTab)) {
                return true
            } else
                return false
        } else {
            return menuConfig?.drawerConfigs?.editForm?.enabled ?? menuConfig?.drawerConfigs?.isEditable ?? false
        }
    }, [activeTab, selectedRow, menuConfig, haveTabs]);

    const handleSaveClick = async () => {
        if (CustomEditForm && tabMode === 'edit') {
            if (customFormRef.current) {
                customFormRef.current.submit();
            }
        } else {
            const errors = await formik.validateForm();

            const markAllTouched = (values) => {
                const touched = {};
                Object.keys(values).forEach(key => {
                    const value = values[key];
                    if (Array.isArray(value)) {
                        touched[key] = true;
                    } else if (value && typeof value === 'object' && !value.iso) {
                        touched[key] = markAllTouched(value);
                    } else {
                        touched[key] = true;
                    }
                });
                return touched;
            };

            const touchedFields = markAllTouched(formik.values);
            formik.setTouched(touchedFields, false);

            if (Object.keys(errors).length === 0) {
                formik.handleSubmit();
            }
        }
    }


    const formik = useFormik({
        initialValues: initialValue,
        validationSchema: validationSchema,
        validateOnBlur: true,
        validateOnChange: true,
        onSubmit: (values) => {
            try {
                const drawerItems = menuConfig?.drawerConfigs?.items || [];

                const processedValues = processAutoGenerateMap(values, drawerItems);

                //------- remove fields from submission ( item.excludeFromSubmit)-----------------------------
                const excludedFields = drawerItems
                    .filter(item => item.excludeFromSubmit)
                    .map(item => item.fieldName);

                //------- remove source fields used in autoGenerateMap----------------------------------
                drawerItems.forEach(item => {
                    const autoGenerateMap = item.formConfig?.autoGenerateMap || item.autoGenerateMap;
                    if (autoGenerateMap && Array.isArray(autoGenerateMap)) {
                        autoGenerateMap.forEach(config => {
                            if (config.sourceFields && Array.isArray(config.sourceFields)) {
                                config.sourceFields.forEach(sourceField => {
                                    if (!excludedFields.includes(sourceField)) {
                                        excludedFields.push(sourceField);
                                    }
                                });
                            }
                        });
                    }
                });

                const filteredValues = {};
                Object.keys(processedValues).forEach(fieldName => {
                    if (!excludedFields.includes(fieldName)) {
                        filteredValues[fieldName] = processedValues[fieldName];
                    }
                });
                //  ------remove field with value or empty string (this will become issue is some specofic case need to v=revisit this logic once more)g------
                const cleanValues = (obj) => {
                    if (obj === null || obj === undefined || obj === '') {
                        return undefined;
                    }

                    if (typeof obj !== 'object') {
                        return obj;
                    }

                    if (Array.isArray(obj)) {
                        return obj.length > 0 ? obj : undefined;
                    }

                    const cleaned = {};
                    for (const [key, value] of Object.entries(obj)) {
                        const cleanedValue = cleanValues(value);
                        if (cleanedValue !== undefined) {
                            cleaned[key] = cleanedValue;
                        }
                    }

                    return Object.keys(cleaned).length > 0 ? cleaned : undefined;
                };

                const cleanedValues = cleanValues(filteredValues) || {};
                const changedValues = getChangedValues(cleanedValues, formik.initialValues);

                if (Object.keys(changedValues).length === 0) {
                    toast.warn("No Changes Found");
                    formik.resetForm(values);
                    return;
                }

                dispatch(
                    updateCommonMenuDataByID({
                        menuConfig: menuConfig,
                        id: selectedData?.id,
                        data: changedValues,
                        onSuccess: (data) => {
                            setSelectedData(data);
                            formik.resetForm();
                            formik.resetForm({
                                values: data || {}
                            });
                            setTabMode('view');
                        }
                    })
                )
            } catch (error) {
                toast.error("Error in Edit-Form Submission")
                console.error("[ error ] ==========", error);
            }
        },
        enableReinitialize: true
    });

    // useEffect(() => {
    //     if (tabMode === 'edit' && formik.errors && Object.keys(formik.errors).length > 0) {
    //         console.warn(' [CommonDrawer] Form validation errors:', formik.errors);
    //         console.warn(' [CommonDrawer] Form values:', formik.values);
    //         console.warn(' [CommonDrawer] Form validity:', { isValid: formik.isValid, isDirty: formik.dirty });
    //     }
    // }, [formik.errors, formik.values, formik.isValid, formik.dirty, tabMode]);

    const drawerWidths = {
        sm: {
            xs: '100%',
            sm: '100%',
            md: '60%',
            lg: '50%',
        },
        md: {
            xs: '100%',
            sm: '100%',
            md: '70%',
            lg: '60%',
        },
        lg: {
            xs: '100%',
            sm: '100%',
            md: '80%',
            lg: '70%',
        },
        xl: {
            xs: '100%',
            sm: '100%',
            md: '90%',
            lg: '77%',
        }
    };

    const drawerSize = menuConfig?.drawerConfigs?.size || 'lg';
    const drawerWidth = drawerWidths[drawerSize] || drawerWidths.lg;


    const handleClose = () => {
        setTabMode('view')
        // dispatch(cleardataByFilter({}))
        handleCloseDrawer()
    };
    const handleEditClick = () => {
        setTabMode("edit")
    }
    const handleCancelClick = () => {
        setTabMode("view")
    }


    const handleDeleteClick = () => {
        setOpenDeleteModal(true);
    };

    const handleConfirmDelete = () => {
        dispatch(
            deleteCommonMenuDataByID({
                menuConfig: menuConfig,
                id: selectedData?.id,
                onSuccess: () => {
                    handleClose();
                    setOpenDeleteModal(false);
                    if (onRefresh) onRefresh();
                }
            })
        );
    };



    const handleTabChange = (_, newIndex) => {
        // dispatch(cleardataByFilter({}))
        setActiveTabIndex(newIndex);
        const selectedTab = tabs[newIndex];
        setActiveTab(selectedTab)

    };

    const renderActiveTabContent = () => {

        const activeTab = tabs?.[activeTabIndex];
        const activeTabType = activeTab?.type ? activeTab?.type : (menuConfig?.drawerConfigs?.items?.length) ? 'noTabs' : 'null'

        switch (activeTabType) {
            case "null":
                return (
                    <>
                        <CommonErrorFallback hint={"Error in Drawer tab config ⚠️"} />
                    </>
                );
            case "noTabs":
                return (
                    <Suspense fallback={<div></div>}>
                        <CommonTab
                            dataRow={selectedData}
                            tabItems={menuConfig?.drawerConfigs.items}
                            menuConfig={menuConfig}
                            haveTabs={haveTabs}
                            isEditable={isEditable}
                            tabMode={tabMode}
                            formik={formik}
                        />
                    </Suspense>
                );
            case "commonTab":
                return (
                    <CommonTab
                        key={activeTab.label}
                        dataRow={selectedData}
                        tabItems={activeTab.items}
                        menuConfig={menuConfig}
                        haveTabs={haveTabs}
                        isEditable={isEditable}
                        tabMode={tabMode}
                        formik={formik}
                    />
                );
            case "customAuditLog":
                return (
                    <AuditLogTab data={selectedData} />
                );


            default:
                return (
                    <>
                        <CommonErrorFallback hint={"Error in Drawer tab config ⚠️"} />
                    </>
                );
        }

    };

    const handleCustomFormSuccess = (data) => {
        setSelectedData(data);
        setTabMode('view');
        if (onRefresh) onRefresh();
    };

    return (
        <Drawer

            anchor="right"
            open={open}
            onClose={
                handleCloseDrawer
            }
            sx={{
                '& .MuiBackdrop-root': {
                    backgroundColor: 'rgb(0 0 0 / 8%)'
                },
                width: drawerWidth,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    top: '60px',
                    height: 'calc(100vh - 60px)',
                    padding: '2% 2% 1.5% 3%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                },
            }}
        >
            <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>

                <Grid
                    container
                    spacing={1}
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    alignContent="stretch"
                    wrap="wrap"
                >
                    <Grid item >
                        <Box sx={{ marginBottom: 2 }}>
                            {(selectedRow || selectedData) && (
                                <Grid container direction="column" spacing={0}>
                                    <Grid item>
                                        <Grid container direction="row" alignItems="center" spacing={2}>
                                            <Grid item>
                                                <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                                                    {drawerTitle}
                                                </Typography>
                                            </Grid>
                                            {selectedData?.[statusField] && (
                                                <>
                                                    <Grid item>
                                                        <Divider orientation="vertical" flexItem sx={{ height: '30px' }} />
                                                    </Grid>
                                                    <Grid item>
                                                        <Status status={selectedData?.[statusField] || ''} />
                                                    </Grid>
                                                </>
                                            )}
                                            {selectedData?.[priorityField] && (
                                                <>
                                                    <Grid item>
                                                        <Divider orientation="vertical" flexItem sx={{ height: '30px' }} />
                                                    </Grid>
                                                    <Grid item>
                                                        {/* <Priority priority={selectedData?.[priorityField] || ''} /> */}
                                                        <>Priority component not found !</>
                                                    </Grid>
                                                </>
                                            )}
                                        </Grid>
                                    </Grid>
                                    {subtTitle && (
                                        <Grid mt={1} item>
                                            <Grid container direction="row" alignItems="start" spacing={1}>
                                                {subtTitle.label && <Grid item>
                                                    <Typography color="#474747">
                                                        {subtTitle.label} :
                                                    </Typography>
                                                </Grid>}
                                                <Grid item>
                                                    <Typography color="#474747">
                                                        {selectedData?.[subtTitle.fieldName]}
                                                    </Typography>
                                                </Grid>
                                            </Grid>
                                        </Grid>)}

                                </Grid>

                            )}
                        </Box>
                    </Grid>
                    <Grid item sx={{ zIndex: 2 }}>
                        <IconButton size='30px' onClick={handleClose} sx={{ padding: '8px', borderRadius: '50%', '&:hover': { backgroundColor: '#e0e0e0' } }}>
                            <CloseIcon />
                        </IconButton>
                    </Grid>
                </Grid>
                <Divider sx={{ mt: 1, mb: 2, borderColor: 'brand.border' }} />

                {(!CustomEditForm || tabMode !== 'edit') && menuConfig?.drawerConfigs?.haveTabs && (tabs.length > 1) && (
                    <Tabs
                        value={activeTabIndex}
                        onChange={handleTabChange}
                        indicatorColor="primary"
                        textColor="primary"
                        variant="scrollable"
                        scrollButtons="auto"
                        allowScrollButtonsMobile
                        aria-label="scrollable auto tabs example"
                        sx={{
                            // marginX: { xs: -0.5, sm: -2 },
                            '& .MuiTabs-flexContainer': {
                                flexWrap: 'nowrap'
                            },
                            overflowX: 'auto',
                            '& .MuiTabs-scrollButtons': {
                                width: '25px',
                                '&.Mui-disabled': {
                                    opacity: 0.4
                                }
                            }
                        }}
                    >
                        {tabs.map((tab, index) => (
                            <Tab
                                key={index}
                                label={tab.label}
                                sx={{ whiteSpace: 'nowrap', minWidth: 'fit-content' }}
                            />
                        ))}
                    </Tabs>
                )}


                <Box
                    sx={{
                        flexGrow: 1,
                        overflowY: 'auto',
                        paddingRight: 1,
                        '&::-webkit-scrollbar': {
                            width: '8px',
                        },
                        '&::-webkit-scrollbar-track': {
                            backgroundColor: theme.palette.background.default,
                            borderRadius: '10px',
                        },
                        '&::-webkit-scrollbar-thumb': {
                            backgroundColor: '#cfcccc',
                            borderRadius: '10px',
                            border: `2px solid ${theme.palette.background.default}`,
                        },
                    }}
                >
                    {CustomEditForm && tabMode === 'edit' ? (
                        <CustomEditForm
                            ref={customFormRef}
                            data={selectedData}
                            handleClose={handleClose}
                            onRefresh={onRefresh}
                            menuConfig={menuConfig}
                            disabled={false} // Always enabled since it's only shown in edit mode
                            onSuccess={handleCustomFormSuccess}
                        />
                    ) : renderActiveTabContent()}
                </Box>


                <Box sx={{ marginTop: 'auto' }}>
                    <Grid container spacing={2}>
                        {isEditable ? (
                            <>
                                <Grid item xs={6}>
                                    {tabMode == "edit" ? <Button
                                        variant="outlined"
                                        fullWidth
                                        onClick={handleCancelClick}
                                    >
                                        Cancel
                                    </Button> : <Button
                                        onClick={handleDeleteClick}
                                        variant="outlined"
                                        fullWidth
                                        color='error'
                                        sx={{
                                            color: 'rgb(167, 7, 7)',
                                        }}
                                    >
                                        Delete
                                    </Button>}
                                </Grid>

                                <Grid item xs={6}>
                                    {tabMode == "edit" ? <Button
                                        variant="contained"
                                        fullWidth
                                        onClick={handleSaveClick}
                                    >
                                        Save
                                    </Button> : <Button
                                        variant="contained"
                                        fullWidth
                                        onClick={handleEditClick}
                                    >
                                        Edit
                                    </Button>}

                                </Grid>
                            </>
                        ) : (
                            <Grid item xs={12}>
                                <Button
                                    onClick={handleClose}
                                    variant="contained"
                                    fullWidth
                                >
                                    Close
                                </Button>
                            </Grid>
                        )}
                    </Grid>
                </Box>
            </Box>
            <DeleteConfirmationModal
                open={openDeleteModal}
                handleClose={() => setOpenDeleteModal(false)}
                onDeleteConfirm={handleConfirmDelete}
                itemName={menuConfig?.drawerConfigs?.defaultTitle}
            />
        </Drawer >
    );
};

export default CommonDrawer;
