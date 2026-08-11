import React, { useState } from 'react';
import { useField, useFormikContext } from 'formik';
import { TextField, Autocomplete, Grid, InputAdornment, Paper, Typography } from '@mui/material';
import { getCountryFlagUrl, FlagResolution } from 'utils/getCountryFlag';
import { phoneCodeToCountryCode } from 'enums/PhoneCodeWithCtryCode';
import PropTypes from 'prop-types';

const PhoneTextField = ({
  label,
  mobileNoname,
  mobileNoCode,
  disabled,
  onPhoneBlur
}) => {
  const [field] = useField(mobileNoname);
  const { setFieldValue, touched, errors, values, setFieldTouched } = useFormikContext();

  const masterData = Object.keys(phoneCodeToCountryCode).map(key => ({
    phoneCode: key,
    countryCode: phoneCodeToCountryCode[key].code,
    name: phoneCodeToCountryCode[key].name
  }));

  const hasPhoneError = !!(touched[mobileNoname] && errors[mobileNoname]);
  const hasCodeError = !!(touched[mobileNoCode] && errors[mobileNoCode]);
  const hasUnifiedError = hasPhoneError || hasCodeError;

  const handleInputChange = (value, isCode) => {
    let code = '';
    let num = '';

    if (value?.length > 10 && (value?.startsWith('+') || value?.startsWith('00'))) {
      if (value?.startsWith('+')) {
        code = value.slice(0, 3);
        num = value.slice(3).trim();
      } else if (value?.startsWith('00')) {
        let slicedNum = value.slice(2);
        code = slicedNum.slice(0, 2);
        num = slicedNum.slice(2).trim();
      } else if (!value?.startsWith('+') && !value?.startsWith('00')) {
        code = value.slice(0, 2);
        num = value.slice(2).trim();
      }

      code = code?.startsWith('+') ? code : `+${code}`;
      setFieldValue(mobileNoCode, code);
      setFieldValue(mobileNoname, num);
    }
    setFieldValue(mobileNoname, num || value);
  };

  const handlePhoneCodeChange = (value) => {
    const formattedPhoneCode = value?.phoneCode?.startsWith('+')
      ? value?.phoneCode
      : `+${value?.phoneCode}`;
    setFieldValue(mobileNoCode, formattedPhoneCode);
    if (field?.value !== '') {
      handleInputChange(field?.value, formattedPhoneCode);
    }
  };

  return (
    <Grid container>
      <Grid item xs={4}>
        <Autocomplete
          name={mobileNoCode}
          disabled={disabled}
          options={masterData}
          getOptionLabel={(option) => (option?.countryCode ? option?.countryCode : option || '')}
          filterOptions={(options, { inputValue }) => {
            return options.filter(
              (option) =>
                option?.countryCode?.toLowerCase().includes(inputValue.toLowerCase()) ||
                option?.phoneCode?.toLowerCase().includes(inputValue.toLowerCase()) ||
                option?.name?.toLowerCase().includes(inputValue.toLowerCase())
            );
          }}
          disableClearable
          onChange={(_, value) => {
            if (value !== null) {
              handlePhoneCodeChange(value);
            } else {
              setFieldValue(mobileNoCode, '');
            }
          }}
          value={(() => {
            const rawCode = values[mobileNoCode];
            if (!rawCode || rawCode === '') return null;
            const normalizedCode = rawCode?.startsWith('+') ? rawCode : `+${rawCode}`;
            const mappedCountryCode = phoneCodeToCountryCode[normalizedCode]?.code;
            const option = mappedCountryCode && masterData.find(o => o?.countryCode === mappedCountryCode || o?.phoneCode === normalizedCode);
            return option ?? (mappedCountryCode || null);
          })()}
          isOptionEqualToValue={(option, value) => {
            if (!value) return !option;
            if (typeof value === 'string') return option?.countryCode === value;
            return option?.countryCode === value?.countryCode || option?.phoneCode === value?.phoneCode;
          }}
          renderOption={(props, option) => (
            <li {...props} key={props?.id || option?.countryCode}>
              <img
                src={getCountryFlagUrl(option?.countryCode, FlagResolution.PX100)}
                alt="Flag"
                width={22}
                height={16}
                style={{ marginRight: '4px', minWidth: '22px', flexShrink: 0 }}
              />
              {option?.name} {option?.phoneCode}
            </li>
          )}
          renderInput={(params) => (
            <TextField
              {...params}
              name={mobileNoCode}
              label={label}
              variant="outlined"
              InputLabelProps={{ shrink: true }}
              placeholder="Select"
              error={hasUnifiedError}
              helperText={
                touched[mobileNoCode] && errors[mobileNoCode] ? (
                  <Typography sx={{ color: '#f44336', fontSize: '12px', display: 'block', margin: '0px' }} component="span">
                    {errors[mobileNoCode]}
                  </Typography>
                ) : ''
              }
              sx={{
                '& .MuiInputBase-input.MuiOutlinedInput-input': {
                  backgroundColor: '#fff'
                },
                '& .MuiAutocomplete-input': {
                  minWidth: '0px !important'
                },
                '& .MuiOutlinedInput-notchedOutline': {
                  borderTopRightRadius: '0px !important',
                  borderBottomRightRadius: '0px !important',
                  borderRightColor: 'transparent !important'
                },
                '& .MuiInputBase-root.MuiOutlinedInput-root': {
                  backgroundColor: '#fff',
                  height: '56px',
                  boxSizing: 'border-box',
                  paddingRight: '8px !important'
                }
              }}
              InputProps={{
                ...params.InputProps,
                startAdornment: (
                  values[mobileNoCode] ? (
                    <InputAdornment position="start" sx={{ flexShrink: 0, mr: 0.5 }}>
                      <img
                        src={getCountryFlagUrl(phoneCodeToCountryCode[values[mobileNoCode]]?.code, FlagResolution.PX100)}
                        alt="Flag"
                        width={22}
                        height={16}
                        style={{ minWidth: '22px', flexShrink: 0 }}
                      />
                    </InputAdornment>
                  ) : null
                )
              }}
            />
          )}
          PaperComponent={(props) => (
            <Paper
              {...props}
              style={{
                width: 'fit-content',
                boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px',
                marginBottom: '5px',
                whiteSpace: 'nowrap',
                display: 'inline-block'
              }}
            />
          )}
        />
      </Grid>
      <Grid item xs={8}>
        <TextField
          autoComplete="new-mobileNumber"
          disabled={disabled}
          name={mobileNoname}
          id={mobileNoname}
          fullWidth
          onBlur={(e) => {
            setFieldTouched(mobileNoname, true);
            setFieldTouched(mobileNoCode, true);
            if (onPhoneBlur) onPhoneBlur(e, values[mobileNoCode]);
          }}
          error={hasUnifiedError}
          helperText={
            touched[mobileNoname] && errors[mobileNoname] ? (
              <Typography sx={{ color: '#f44336', fontSize: '12px', display: 'block', margin: '0px' }} component="span">
                {errors[mobileNoname]}
              </Typography>
            ) : ''
          }
          onChange={(e) => {
            setFieldTouched(mobileNoname, true, false);
            const sanitizedValue = e.target.value.trim().replace(/[^a-zA-Z0-9]/g, '');
            handleInputChange(sanitizedValue);
          }}
          InputLabelProps={{ shrink: true }}
          placeholder="Enter here"
          value={field?.value || ''}
          variant="outlined"
          onKeyPress={(e) => {
            if (!/^[0-9\b]+$/.test(e.key)) e.preventDefault();
          }}
          sx={{
            '& .MuiOutlinedInput-notchedOutline': {
              borderTopLeftRadius: '0px !important',
              borderBottomLeftRadius: '0px !important',
            },
            '& .MuiInputBase-root.MuiOutlinedInput-root': {
              backgroundColor: '#fff',
              height: '56px',
              boxSizing: 'border-box'
            }
          }}
          InputProps={{
            startAdornment:
              values[mobileNoCode] !== '' ? (
                <InputAdornment position="start">{values[mobileNoCode]}</InputAdornment>
              ) : null
          }}
        />
      </Grid>
    </Grid>
  );
};

PhoneTextField.propTypes = {
  label: PropTypes.node.isRequired,
  mobileNoname: PropTypes.string.isRequired,
  mobileNoCode: PropTypes.string.isRequired,
  disabled: PropTypes.bool,
  onPhoneBlur: PropTypes.func
};

export default PhoneTextField;
