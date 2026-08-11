import React, { useState, useEffect, useRef } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import Box from '@mui/system/Box';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';
import { getReferenceData } from 'container/ReferenceDataContainer/slice';
import { checkEmailExists, checkPhoneExists, clearValidationState } from 'container/UtilContainer/slice';

import Textfield from 'ui-components/Common/TextField';
import Dropdown from 'ui-components/Common/DropDown';
import PhoneTextField from 'ui-components/Common/PhoneTextField';
// import commonStyles from 'assets/style/Style';
import userManagementStyles from "./style";

const AddUserForm = ({ formtype, data, handleClose, formRef, onSubmit: customOnSubmit, disabled }) => {

  const theme = useTheme();
  // const style = commonStyles(theme);
  const userStyles = userManagementStyles(theme);

  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const localFormikRef = useRef(null);
  const formikRef = formRef || localFormikRef;

  const userRole = useSelector((state) => state?.referenceData?.data?.roles || []);
  const userDesignations = useSelector((state) => state?.referenceData?.data?.designations || []);
  const branchesList = useSelector((state) => state?.referenceData?.data?.branches || []);
  const emailExists = useSelector((state) => state.util.emailExists);
  const phoneExists = useSelector((state) => state.util.phoneExists);

  useEffect(() => {
    if (formtype && formtype === 'editform') {
      dispatch(
        getReferenceData({
          apiModule: 'backendIp',
          endPoint: '/roles',
          params: {
            size: 50,
            skip: 0,
            baseFilter: {
              userType: { like: data?.userType, options: 'i' }
            }
          },
          dataKey: 'roles'
        })
      );
    } else {
      dispatch(
        getReferenceData({
          apiModule: 'backendIp',
          endPoint: '/roles',
          params: {
            size: 50,
            skip: 0,
            baseFilter: {
              userType: { like: 'systemUser', options: 'i' }
            }
          },
          dataKey: 'roles'
        })
      );
    }
  }, [data?.userType]);

  useEffect(() => {
    dispatch(getReferenceData({
      apiModule: 'backendIp',
      endPoint: '/utils/designations',
      params: {},
      dataKey: 'designations'
    }));
    dispatch(getReferenceData({
      apiModule: 'backendIp',
      endPoint: '/branches',
      params: { size: 50, skip: 0 },
      dataKey: 'branches'
    }));
  }, []);

  useEffect(() => {
    dispatch(clearValidationState());
  }, [dispatch, formtype]);

  useEffect(() => {
    if (formikRef.current && emailExists !== null) {
      formikRef.current.validateField('email');
    }
  }, [emailExists]);

  useEffect(() => {
    if (formikRef.current && phoneExists !== null) {
      formikRef.current.validateField('phone');
    }
  }, [phoneExists]);


  const initialValues = {
    firstName: formtype === 'editform' ? data?.firstName || '' : '',
    lastName: formtype === 'editform' ? data?.lastName || '' : '',
    middleName: formtype === 'editform' ? data?.middleName || '' : '',
    phoneCode: formtype === 'editform' ? (data?.phone?.includes('-') ? data.phone.split('-')[0] : '+91') : '+91',
    phone: formtype === 'editform' ? (data?.phone?.includes('-') ? data.phone.substring(data.phone.indexOf('-') + 1) : data?.phone || '') : '',
    username: formtype === 'editform' ? data?.username || '' : '',
    email: formtype === 'editform' ? data?.email || '' : '',
    password: formtype === 'editform' ? data?.password || '' : '',
    role: formtype === 'editform' ? data?.role || '' : '',
    designation: formtype === 'editform' ? data?.designation || '' : '',
    status: formtype === 'editform' ? data?.status || '' : '',
    userType: formtype === 'editform' ? data?.userType || '' : 'systemUser',
    branch: formtype === 'editform' ? data?.branch || '' : '',
    branchCode: formtype === 'editform' ? data?.branchCode || '' : ''
  };


  const validationSchema = Yup.object({
    firstName: Yup.string().required('Required'),
    lastName: Yup.string(),
    middleName: Yup.string(),
    password:
      formtype === 'addform'
        ? Yup.string().required('Password is Required').min(8, 'Password must be at least 8 characters long')
        : Yup.string(),
    role: Yup.string().required('Required'),
    designation: Yup.string().required('Required'),
    branch: Yup.string().required('branch Required'),
    // branchCode: Yup.string().required('branch Code Required')
    phoneCode: Yup.string().required('Country code is required'),
    phone: Yup.string()
      .required('Mobile number is required')
      .matches(/^\d{8,15}$/, 'Mobile number must be between 8 and 15 digits')
      .test('checkPhoneNumber', 'This mobile number is already exists', function () {
        if (phoneExists === true) {
          return false;
        }
        return true;
      }),
    email: Yup.string()
      .email('Must be a valid email')
      .max(255)
      .required('Email is required')
      .when([], {
        is: () => emailExists === true,
        then: Yup.string().test('checkEmail', 'This email is already exists', () => false)
      }),

  });

  const userRoleData = userRole?.map((item) => {
    return {
      id: item.name,
      name: item.name
    };
  });

  const designationData = userDesignations?.map((item) => {
    return {
      id: item.name,
      name: item.name
    };
  });

  const status = [
    { id: 'created', value: 'created', name: 'created' },
    { id: 'active', value: 'active', name: 'active' },
    { id: 'suspended', value: 'suspended', name: 'suspended' }
  ];
  const onSubmit = (values, { resetForm }) => {
    let payload = {};

    if (formtype === 'editform') {
      Object.keys(values).forEach((key) => {
        if (values[key] !== initialValues[key]) {
          payload[key] = values[key];
        }
      });

      if (payload.phone !== undefined || payload.phoneCode !== undefined) {
        payload.phone = `${values.phoneCode}-${values.phone.trim()}`;
      }
      if (payload.email !== undefined) {
        payload.email = payload.email.trim();
      }
      if (payload.branch !== undefined) {
        const selectedBranch = branchesList.find((branch) => branch.branchId === values.branch);
        payload.branchCode = selectedBranch ? String(selectedBranch.code) : '';
        payload.operationalBranches = values.branch ? [values.branch] : [];
      }

      delete payload.phoneCode;
    } else {
      payload = { ...values };
      payload.email = payload.email.trim();
      payload.phone = `${payload.phoneCode}-${payload.phone.trim()}`;

      const selectedBranch = branchesList.find((branch) => branch.branchId === payload.branch);
      payload.branchCode = selectedBranch ? String(selectedBranch.code) : '';
      payload.operationalBranches = payload.branch ? [payload.branch] : [];

      delete payload.phoneCode;
    }

    if (customOnSubmit) {
      customOnSubmit(payload, { resetForm });
    }
  };

  const dropData = [
    // { id: 'vendor', name: 'Vendor' },
    // { id: 'customer', name: 'Customer' },
    { id: 'systemUser', name: 'System User' }
  ];

  return (
    <Box onClose={handleClose} mt={4}>
      <Formik
        innerRef={formikRef}
        enableReinitialize={true}
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {(formik) => (
          <Form>
            <Grid container spacing={2}></Grid>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4}>
                <Textfield
                  name="firstName"
                  id="firstName"
                  label={
                    <span style={userStyles.labelText} className="red-star">
                      First Name<span style={userStyles.requiredAsterisk}> *</span>
                    </span>
                  }
                  component={Textfield}
                  disabled={disabled}
                />
                <ErrorMessage name="firstName" component="div" style={userStyles.errorMessage} />
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Textfield name="middleName" id="middleName" label="Middle Name" component={Textfield} disabled={disabled} />
                <ErrorMessage name="middleName" component="div" style={userStyles.errorMessage} />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Textfield name="lastName" id="lastName" label="Last Name" component={Textfield} disabled={disabled} />
                <ErrorMessage name="lastName" component="div" style={userStyles.errorMessage} />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <PhoneTextField
                  label={
                    <span style={userStyles.labelText}>
                      Phone<span style={userStyles.requiredAsterisk}> *</span>
                    </span>
                  }
                  mobileNoname="phone"
                  mobileNoCode="phoneCode"
                  onPhoneBlur={(e, currentCode) => {
                    const phoneValue = e.target.value?.trim();
                    if (phoneValue && /^\d{8,15}$/.test(phoneValue)) {
                      const fullPhone = currentCode ? `${currentCode}-${phoneValue}` : phoneValue;
                      dispatch(checkPhoneExists(fullPhone));
                    }
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Textfield
                  type="email"
                  name="email"
                  id="email"
                  label={
                    <span style={userStyles.labelText}>
                      Email<span style={userStyles.requiredAsterisk}> *</span>
                    </span>
                  }
                  component={Textfield}
                  disabled={disabled}
                  onBlur={(e) => {
                    formik.setFieldTouched('email', true);
                    const emailValue = e.target.value?.trim();
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (emailValue && emailRegex.test(emailValue)) {
                      dispatch(checkEmailExists(emailValue));
                    }
                  }}
                />
                <ErrorMessage name="email" component="div" style={userStyles.errorMessage} />
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Field
                  name="userType"
                  id="userType"
                  component={Dropdown}
                  options={dropData}
                  label="User Type"

                  onChange={(_, value) => {
                    dispatch(
                      getReferenceData({
                        apiModule: 'backendIp',
                        endPoint: '/roles',
                        params: {
                          size: 50,
                          skip: 0,
                          baseFilter: {
                            userType: { like: value.name, options: 'i' }
                          }
                        },
                        dataKey: 'roles'
                      })
                    );
                  }}
                  disabled={disabled}
                />
                <ErrorMessage name="userType" component="div" style={userStyles.errorMessage} />
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Field
                  name="role"
                  id="role"
                  component={Dropdown}
                  options={userRoleData}
                  disabled={disabled}
                  label={
                    <span style={userStyles.labelText}>
                      Role<span style={userStyles.requiredAsterisk}> *</span>
                    </span>
                  }
                />
                <ErrorMessage name="role" component="div" style={userStyles.errorMessage} />
              </Grid>

              <Grid item xs={12} sm={6} md={4}>
                <Field
                  name="designation"
                  id="designation"
                  component={Dropdown}
                  options={designationData}
                  label="Designation"
                  disabled={disabled}
                />
                <ErrorMessage name="designation" component="div" style={userStyles.errorMessage} />
              </Grid>

              {formtype && formtype == 'addform' ? (
                <>
                  <Grid item xs={12} sm={6} md={4}>
                    <Field name="password">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          type={showPassword ? 'text' : 'password'}
                          id="password"
                          autoComplete="new-password"
                          label={
                            <span style={userStyles.labelText}>
                              Password<span style={userStyles.requiredAsterisk}> *</span>
                            </span>
                          }
                          fullWidth
                          variant="filled"
                          disabled={disabled}
                          error={meta.touched && Boolean(meta.error)}
                          helperText={meta.touched && meta.error}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  onClick={() => setShowPassword(!showPassword)}
                                  edge="end"
                                  tabIndex={-1}
                                >
                                  {showPassword ? <VisibilityOff /> : <Visibility />}
                                </IconButton>
                              </InputAdornment>
                            )
                          }}
                          sx={userStyles.passwordField}
                        />
                      )}
                    </Field>
                  </Grid>
                </>
              ) : (
                ' '
              )}
              {formtype === 'editform' && (
                <Grid item xs={12} sm={6} md={4}>
                  <Field
                    name="status"
                    id="status"
                    component={Dropdown}
                    options={status}
                    label={
                      <span style={userStyles.labelText}>
                        Status<span style={userStyles.requiredAsterisk}> *</span>
                      </span>
                    }
                    disabled={disabled}
                  />
                  <ErrorMessage name="status" component="div" style={userStyles.errorMessage} />
                </Grid>
              )}
              <Grid item xs={12} sm={6} md={4}>
                <Field
                  dropDownName="branchName"
                  dropDownKey="branchId"
                  name="branch"
                  id="branch"
                  component={Dropdown}
                  options={branchesList}
                  label="Branch"
                  disabled={disabled}
                />
                <ErrorMessage name="branch" component="div" style={userStyles.errorMessage} />
              </Grid>

            </Grid>

          </Form>
        )}
      </Formik>
    </Box >
  );
};
AddUserForm.propTypes = {
  formtype: PropTypes.string.isRequired,
  data: PropTypes.any.isRequired,
  handleClose: PropTypes.func.isRequired,
  formRef: PropTypes.object,
  disabled: PropTypes.bool,
  onSubmit: PropTypes.func
};

export default AddUserForm;
