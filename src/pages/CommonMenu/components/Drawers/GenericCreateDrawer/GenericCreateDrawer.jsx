import React, { useMemo, useRef, useEffect } from 'react';
import { Drawer, Box, IconButton, Button, Grid, Typography, Divider } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useFormik } from 'formik';
import { useDispatch } from 'react-redux';
import { set } from 'lodash';
import CommonTab from '../../Tabs/CommonTab';
import { createCommonMenuData } from 'container/commonMenuContainer/slice';
import { getLastSeqNumber } from 'container/UtilContainer/slice';
import { buildValidationSchema } from 'utils/formValidation';
import { processAutoGenerateMap } from 'utils/processAutoGenerateMap';
import { visibility } from 'utils/fieldUtils';
import { CreateFormRegistry } from '../../Forms/FormRegistry';

import { useSelector } from 'react-redux';

const GenericCreateDrawer = ({ open, handleClose, createForm, menuConfig, onRefresh }) => {

    const dispatch = useDispatch();

    const LastSeqNumber = useSelector((state) => state.util?.sequenceNo?.[menuConfig?.menuKey]);
    const items = createForm?.items || [];

    const initialValues = useMemo(() => {
        const values = {};
        items.forEach(item => {
            if (item.readOnly) return;

            const defaultValue = item.formConfig?.defaultValue ?? item.defaultValue;

            if (defaultValue !== undefined) {
                set(values, item.fieldName, defaultValue);
            } else if (item.type === 'coordinates' || item.type === 'coordinates-string' || item.type === 'coordinates-number') {
                set(values, item.fieldName, ['', '']);
            } else if (item.type === 'array' || item.type === 'array-object' || item.type === 'array-string' || item.type === 'dynamic-array') {
                set(values, item.fieldName, []);
            } else if (item.type === 'checkbox' || item.type === 'boolean') {
                set(values, item.fieldName, false);
            } else {
                set(values, item.fieldName, '');
            }
        });
        return values;
    }, [items]);

    const validationSchema = useMemo(() => {
        return buildValidationSchema(items);
    }, [items]);

    const formik = useFormik({
        initialValues: initialValues,
        validationSchema: validationSchema,
        enableReinitialize: true,
        onSubmit: (values) => {
            const processedValues = processAutoGenerateMap(values, items);

            //------- remove fields from submission ( item.excludeFromSubmit)-----------------------------
            const excludedFields = items
                .filter(item => item.excludeFromSubmit || !visibility(item, values, null))
                .map(item => item.fieldName);

            //------- remove source fields used in autoGenerateMap----------------------------------
            items.forEach(item => {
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
            //  ------remove field with value null or empty string ( need to revisit this logic once more------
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

            const finalValues = cleanValues(filteredValues) || {};

            dispatch(createCommonMenuData({
                menuConfig: menuConfig,
                data: finalValues,
                onSuccess: () => {
                    handleClose();
                    formik.resetForm();
                    if (onRefresh) onRefresh();
                }
            }));
        }
    });

    useEffect(() => {
        if (formik.errors && Object.keys(formik.errors).length > 0) {
            console.warn(' [GenericCreateDrawer] Form validation errors:', formik.errors);
            console.warn(' [GenericCreateDrawer] Form values:', formik.values);
        }
    }, [formik.errors, formik.values]);


    // const isButtonAccessible = () => true;

    useEffect(() => {
        const sequenceField = items.find(item => item.formConfig?.autoGenerate?.type === 'sequence');
        if (sequenceField && open && menuConfig?.apiEndPoint) {
            dispatch(getLastSeqNumber({
                endPoint: menuConfig.apiEndPoint,
                limit: 1,
                order: ['sequenceNo DESC'],
                key: menuConfig.menuKey,
                incrementBy: sequenceField.formConfig?.autoGenerate?.incrementBy
            }));
        }
    }, [items, open, dispatch]);

    useEffect(() => {
        const sequenceField = items.find(item => item.formConfig?.autoGenerate?.type === 'sequence');

        if (sequenceField && LastSeqNumber !== undefined) {
            const value = LastSeqNumber !== 0 ? LastSeqNumber : 30000000;
            formik.setFieldValue(sequenceField.fieldName, value);
        }
    }, [LastSeqNumber, items]);

    const customFormRef = useRef(null);
    const CustomForm = CreateFormRegistry[createForm?.formId];

    const handleCreateClick = async () => {
        if (CustomForm) {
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

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={handleClose}
            sx={{
                '& .MuiBackdrop-root': {
                    backgroundColor: 'rgb(0 0 0 / 8%)'
                },
                width: { xs: '100%', sm: '60%', md: '50%' },
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: { xs: '100%', sm: '70%', md: '60%' },
                    top: '60px',
                    height: 'calc(100vh - 60px)',
                    padding: '2% 2% 1.5% 3%',
                    display: 'flex',
                    flexDirection: 'column',
                },
            }}
        >
            <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Grid container justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Grid item>
                        <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
                            {createForm?.buttonLabel || "Create New"}
                        </Typography>
                    </Grid>
                    <Grid item>
                        <IconButton onClick={handleClose} sx={{ padding: '8px', borderRadius: '50%', '&:hover': { backgroundColor: '#e0e0e0' } }}>
                            <CloseIcon />
                        </IconButton>
                    </Grid>
                </Grid>

                <Divider sx={{ mt: -1, mb: 2, borderColor: 'brand.border' }} />



                {CustomForm ? (
                    <Box sx={{
                        flexGrow: 1,
                        overflowY: 'auto',
                        scrollbarWidth: 'none',
                        '&::-webkit-scrollbar': {
                            display: 'none'
                        }
                    }}>
                        <CustomForm
                            ref={customFormRef}
                            handleClose={handleClose}
                            onRefresh={onRefresh}
                            menuConfig={menuConfig}
                        />
                    </Box>
                ) : (
                    <Box sx={{
                        flexGrow: 1,
                        overflowY: 'auto',
                        scrollbarWidth: 'none',
                        '&::-webkit-scrollbar': {
                            display: 'none'
                        }
                    }}>
                        <CommonTab
                            dataRow={{}}
                            tabItems={items}
                            menuConfig={menuConfig}
                            tabMode="edit"
                            formik={formik}
                            haveTabs={false}
                        />
                    </Box>
                )}

                <Box sx={{ mt: 2 }}>
                    <Grid container spacing={2}>
                        <Grid item xs={6}>
                            <Button
                                variant="outlined"
                                fullWidth
                                onClick={handleClose}
                            >
                                Cancel
                            </Button>
                        </Grid>
                        <Grid item xs={6}>
                            <Button
                                variant="contained"
                                fullWidth
                                onClick={handleCreateClick}
                            >
                                Create
                            </Button>
                        </Grid>
                    </Grid>
                </Box>
            </Box>

        </Drawer >
    );
};

export default GenericCreateDrawer;
