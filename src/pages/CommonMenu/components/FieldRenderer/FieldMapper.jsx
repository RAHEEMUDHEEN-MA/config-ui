import React, { useMemo } from "react";
import { get } from "lodash";
import DividerField from "./Fields/DividerField";
import CustomValueField from "./Fields/CustomValueField";
// import RichTextField from "./Fields/RichTextField";
import RedirectField from "./Fields/RedirectField";
import BooleanField from "./Fields/BooleanField";
import StatusField from "./Fields/StatusField";
import SelectField from "./Fields/SelectField";
// import MediaField from "./Fields/MediaField";
import TextInputField from "./Fields/TextInputField";
import ArrayField from "./Fields/ArrayField";
import ArrayObjectField from "./Fields/ArrayObjectField";
import DateField from "./Fields/DateField";
import CoordinatesField from "./Fields/CoordinatesField";
// import CoordinatesField from "./Fields/CoordinatesField";
import DynamicArrayField from "./Fields/DynamicArrayField";
// import DynamicArrayField from "./Fields/DynamicArrayField";
// lazy load DynamicArrayField to avoid circular dependency
// const DynamicArrayField = React.lazy(() => import("./Fields/DynamicArrayField"));
// import ButtonField from "./Fields/ButtonField";
import AttachmentField from "./Fields/AttachmentField";

const REDIRECT_TYPES = ['copyAndRedirect', 'redirect', 'directLink', 'prefixedRedirect', 'copyOnly'];

const FieldMapper = React.memo(({
  type,
  item,
  value,
  data,
  editable,
  formik,
  // menuConfig,
  // updateSelectedData,
  getEditableStyles,

  onRedirect,
  disabled
}) => {
  const fieldName = item.fieldName;

  const sharedProps = useMemo(() => ({
    item,
    value,
    editable: editable && (item.editable !== false) && (!item.readOnly),
    getEditableStyles,
    disabled
  }), [item, value, editable, getEditableStyles, disabled]);

  const formikProps = useMemo(() => ({
    error: get(formik?.errors, fieldName),
    touched: get(formik?.touched, fieldName),
    helperText: get(formik?.errors, fieldName),
    onChange: (val) => formik?.setFieldValue(fieldName, val),
    onBlur: (e) => formik?.handleBlur(e),
    setFieldValue: formik?.setFieldValue,
    formValues: formik?.values,
  }), [formik, fieldName]);

  switch (type) {
    case 'attachment':
    case 'file':
    case 'releasedOn':
      return <AttachmentField {...sharedProps} onChange={formikProps.onChange} setFieldValue={formikProps.setFieldValue} formValues={formikProps.formValues} />;

    case 'boolean':
    case 'checkbox':
      return <BooleanField {...sharedProps} onChange={formikProps.onChange} />;

    case 'status':
      return <StatusField {...sharedProps} {...formikProps} />;

    // case 'image':
    // case 'file':
    //   return <MediaField {...sharedProps} />;

    // case 'button':
    //   return (
    //     <ButtonField
    //       item={item}
    //       data={data}
    //       menuConfig={menuConfig}
    //       updateSelectedData={updateSelectedData}
    //       editable={editable}
    //     />
    //   );

    case 'divider':
      return <DividerField item={item} />;

    case 'customValue':
      return <CustomValueField {...sharedProps} />;

    case 'date':
      return <DateField {...sharedProps} {...formikProps} />;

    case 'array':
    case 'array-string':
      return <ArrayField {...sharedProps} {...formikProps} />;

    case 'array-object':
      return <ArrayObjectField {...sharedProps} {...formikProps} />;

    case 'dynamic-array':
      return (
        <React.Suspense fallback={<div>Loading...</div>}>
          <DynamicArrayField {...sharedProps} {...formikProps} formik={formik} />
        </React.Suspense>
      );

    case 'coordinates':
    case 'coordinates-string':
    case 'coordinates-number':
      return <CoordinatesField {...sharedProps} {...formikProps} />;

    case 'select':
    case 'autocomplete':
      return <SelectField {...sharedProps} {...formikProps} />;

    // case 'richText':
    //   return <RichTextField item={item} value={value} />;

    default:
      if (REDIRECT_TYPES.includes(type)) {
        return (
          <RedirectField
            {...sharedProps}
            data={data}
            onRedirect={onRedirect}
          />
        );
      }
      if ((type === 'text' || type === 'select') && item.optionData?.values) {
        return <SelectField {...sharedProps} {...formikProps} />;
      }

      return <TextInputField {...sharedProps} {...formikProps} />;
  }
});

export default FieldMapper;
