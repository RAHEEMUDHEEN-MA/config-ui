import React, { useMemo, useCallback } from 'react';
import { Grid } from '@mui/material';
import { editabilty, getFieldSize, visibility } from 'utils/fieldUtils';
import { isFieldEditable } from 'utils/formConfigHelper';
import FieldMapper from './FieldMapper';
import { get } from 'lodash';

// import { useGetCurrentUser } from 'hooks/useGetCurrentUser';

export const handleRedirectClick = (item, value, data) => {
  const url = item.url;
  const state = JSON.stringify({
    ...(item.isRedirectByID
      ? { isById: true, id: data[item.idField || item.fieldName] }
      : {
        item: [
          { field: item.paramField || item.fieldName, value: value },
          ...(item.additionalParam
            ? [{ field: item.additionalParam, value: data[item.additionalParam] }]
            : []),
        ],
      }),
    doDrawerOpen: true,
  });
  const encodedState = encodeURIComponent(state);
  if (item.currentTab) {
    window.location.href = `${url}?state=${encodedState}`;
  } else {
    window.open(`${url}?state=${encodedState}`, '_blank');
  }
};

const FieldRenderer = React.memo(({
  mode,
  item,
  data,
  menuConfig,
  formik,
  isButtonAccessible = () => true,
  updateSelectedData,
}) => {

  // const user = useGetCurrentUser();
  const name = item.fieldName;
  const valueFromData = get(data, name) ?? get(data, item.altFieldName);

  const isVisible = useMemo(() => {
    const checkData = formik ? { ...data, ...formik.values } : data;
    return visibility(item, checkData, null) &&
      !(item.type === 'button' && !isButtonAccessible(item));
  }, [item, data, formik, isButtonAccessible]);


  const isEditable = useMemo(() => {
    if (mode !== "edit") return false;
    if (!formik) return false;

    const isEditableField = isFieldEditable(item);
    if (!isEditableField) return false;

    const isConditionsPassed = editabilty(item, data, null);
    return isConditionsPassed;
  }, [mode, item, data, formik]);

  const isDisabled = useMemo(() => {
    if (mode !== "edit") return false;
    if (!formik) return false;

    const disabled = item?.formConfig?.disabled ?? item?.disabled;
    return disabled === true || (item?.editable?.enabled === false);
  }, [mode, item, data, formik]);

  const rawValue = (isEditable || isDisabled) ? get(formik?.values, name) : valueFromData;

  const getEditableStyles = useMemo(() => {
    if (!isEditable) return {};

    return {
      '& .MuiOutlinedInput-root': {
        '&:hover fieldset': {
          borderColor: (theme) => theme.palette.primary.main,
        },
        '&.Mui-focused fieldset': {
          borderColor: (theme) => theme.palette.primary.main,
        },
      },
      '& label.Mui-focused': {
        color: (theme) => theme.palette.primary.main,
      },
    };
  }, [isEditable]);

  const handleRedirect = useCallback((item, value, data) => {
    handleRedirectClick(item, value, data);
  }, []);

  if (!isVisible) return null;

  return (
    <Grid display={item?.display || ''} item xs={12} md={getFieldSize(item.size)}>
      <FieldMapper
        type={item.type}
        item={item}
        value={rawValue}
        data={data}
        editable={isEditable || isDisabled}
        disabled={isDisabled}
        formik={formik}
        menuConfig={menuConfig}
        updateSelectedData={updateSelectedData}
        getEditableStyles={getEditableStyles}
        onRedirect={handleRedirect}
      />
    </Grid>
  );
});

export default FieldRenderer;