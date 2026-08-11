import * as Yup from 'yup';
import { getFormProperty, isFieldEditable, isFieldRequired } from './formConfigHelper';

export const extractDrawerFields = (drawerConfigs) => {
  if (drawerConfigs?.tabs) {
    return drawerConfigs.tabs.flatMap((tab) => tab.items || []);
  }
  return drawerConfigs?.items || [];
};

export const extractSpecificTabsFields = (drawerConfigs, specificTabs = [], customRow = null) => {
  if (!drawerConfigs?.tabs) return [];

  const filteredTabs = specificTabs.length > 0 ? drawerConfigs.tabs.filter((tab) => specificTabs.includes(tab.label)) : drawerConfigs.tabs;

  const extractedFields = filteredTabs.flatMap((tab) => tab.items || []);

  if (customRow) {
    extractedFields.unshift(customRow);
  }

  return extractedFields;
};

export const buildValidationSchema = (fields) => {

  const shape = fields.filter((field) => {
    const isEditable = isFieldEditable(field);
    const hasValidation = getFormProperty(field, 'validation') ||
      getFormProperty(field, 'isRequired') ||
      getFormProperty(field, 'min') !== undefined ||
      getFormProperty(field, 'max') !== undefined;
    return isEditable || hasValidation;
  }).reduce((acc, field) => {
    const key = field._key || field.fieldName || field.name;
    const label = field.label || key;
    let validator;

    switch (field.type) {
      case 'email':
        validator = Yup.string().email(`${label} must be a valid email address`);
        break;

      case 'number':
        validator = Yup.number().typeError(`${label} must be a number`);
        break;

      // case 'objectDate':
      // case 'date':
      //   validator = Yup
      //     .mixed()
      //     .nullable()
      //     .test('is-valid-date', `${label} is required`, function (value) {
      //       // If field is not required and value is null/undefined, it's valid
      //       if (!field.required && !value) return true;

      //       // If field is required or has a value, check structure
      //       if (!value) return false;

      //       // Check if it has the expected structure with iso property
      //       if (value && value.iso) return true;

      //       return false;
      //     });
      //   break;

      case 'objectDate':
      case 'date':
        validator = Yup.string()
          .nullable()
          .test('is-valid-date', `${label} is required`, function (value) {
            const { path, createError } = this;

            if (!getFormProperty(field, 'isRequired') && !value) return true;

            if (!value) {
              return createError({ path, message: `${label} is required` });
            }

            const isValidDate = !isNaN(Date.parse(value));
            if (!isValidDate) {
              return createError({ path, message: `${label} must be a valid date` });
            }

            return true;
          });
        break;

      case 'year':
        validator = Yup.string()
          .nullable()
          .test('is-year', `${label} is required`, function (value) {
            const { path, createError } = this;

            if (!field.required && !value) return true;

            if (!value) {
              return createError({ path, message: `${label} is required` });
            }

            const isValidYear = /^\d{4}$/.test(value);
            if (!isValidYear) {
              return createError({ path, message: `${label} must be a valid year` });
            }

            return true;
          });
        break;

      case 'time':
        validator = Yup.date().nullable().typeError(`${label} must be a valid time`);
        break;

      case 'url':
        validator = Yup.string().url(`${label} must be a valid URL`);
        break;

      case 'autocomplete':
      case 'select':
        validator = Yup.mixed().nullable().typeError(`${label} must be selected`);
        break;

      case 'phone':
        validator = Yup.string().matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/, `${label} must be a valid phone number`);
        break;

      case 'boolean':
      case 'checkbox':
        validator = Yup.boolean();
        break;

      case 'array':
      case 'array-object':
      case 'array-string':
      case 'dynamic-array':
        validator = Yup.array();
        break;

      case 'attachment':
      case 'file':
        validator = Yup.mixed().nullable();
        break;

      case 'coordinates':
      case 'coordinates-string':
        validator = Yup.array()
          .of(Yup.string())
          .length(2, `${label} must have latitude and longitude`)
          .test('coordinates-filled', `${label} is required`, function (value) {
            if (!getFormProperty(field, 'isRequired')) return true;

            if (!value || !Array.isArray(value)) return false;
            return value[0] !== '' && value[0] !== null && value[0] !== undefined &&
              value[1] !== '' && value[1] !== null && value[1] !== undefined;
          });
        break;

      case 'coordinates-number':
        validator = Yup.array()
          .of(Yup.number().typeError('Must be a number'))
          .length(2, `${label} must have latitude and longitude`)
          .test('coordinates-filled', `${label} is required`, function (value) {
            if (!getFormProperty(field, 'isRequired')) return true;

            if (!value || !Array.isArray(value)) return false;
            return value[0] !== '' && value[0] !== null && value[0] !== undefined && !isNaN(value[0]) &&
              value[1] !== '' && value[1] !== null && value[1] !== undefined && !isNaN(value[1]);
          });
        break;

      default:
        validator = Yup.string();
    }

    const isRequired = getFormProperty(field, 'isRequired');
    if (isRequired) {
      if (field.type === 'autocomplete' || field.type === 'select') {
        validator = validator?.required(`${label} is required`);
      } else if (field.type === 'objectDate' || field.type === 'date' || field.type === 'time') {
        validator = validator?.required(`${label} is required`);
      } else if (field.type === 'boolean' || field.type === 'checkbox') {
        validator = validator?.oneOf([true], `${label} must be accepted`);
      } else if (field.type === 'array' || field.type === 'array-object' || field.type === 'array-string' || field.type === 'dynamic-array') {
        validator = validator?.min(1, `${label} is required`);
      } else if (field.type === 'attachment' || field.type === 'file') {
        validator = validator?.required(`${label} is required`);
      } else {
        validator = validator?.required(`${label} is required`);
      }
    }

    if (field.type === 'number') {
      const min = getFormProperty(field, 'min');
      const max = getFormProperty(field, 'max');
      if (min !== undefined) {
        validator = validator?.min(min, `${label} must be at least ${min}`);
      }
      if (max !== undefined) {
        validator = validator?.max(max, `${label} must be at most ${max}`);
      }
    }

    if (field.type === 'string' || !field.type || field.type === 'text' || field.type === 'email' || field.type === 'phone' || field.type === 'textarea') {
      const minLength = getFormProperty(field, 'minLength');
      const maxLength = getFormProperty(field, 'maxLength') || (field.type === 'textarea' ? 1000 : undefined);
      if (minLength !== undefined) {
        validator = validator?.min(minLength, `${label} must be at least ${minLength} characters`);
      }
      if (maxLength !== undefined) {
        validator = validator?.max(maxLength, `${label} must be at most ${maxLength} characters`);
      }

      const pattern = getFormProperty(field, 'pattern');
      const patternMessage = getFormProperty(field, 'patternMessage');
      if (pattern) {
        validator = validator?.matches(new RegExp(pattern), patternMessage || `${label} format is invalid`);
      }
    }

    const customValidation = getFormProperty(field, 'validation');
    if (customValidation && typeof customValidation === 'function') {
      validator = validator?.test('custom', `${label} is invalid`, customValidation);
    }

    if (key.includes('.')) {
      const parts = key.split('.');

      const buildNested = (pathParts, val) => {
        if (pathParts.length === 1) {
          return { [pathParts[0]]: val };
        }
        const [first, ...rest] = pathParts;
        return { [first]: Yup.object().shape(buildNested(rest, val)) };
      };

      const nested = buildNested(parts, validator);
      const rootKey = parts[0];

      if (acc[rootKey]) {
        const existingFields = acc[rootKey].fields || {};
        const newFields = nested[rootKey].fields;
        acc[rootKey] = Yup.object().shape({ ...existingFields, ...newFields });
      } else {
        acc[rootKey] = nested[rootKey];
      }
    } else {
      acc[key] = validator;
    }

    const requiredOnly = getFormProperty(field, 'requiredOnly');
    if (requiredOnly && requiredOnly.field) {
      validator = validator.when(requiredOnly.field, {
        is: (val) => {
          if ('equals' in requiredOnly) return val === requiredOnly.equals;
          if ('notEquals' in requiredOnly) return val !== requiredOnly.notEquals;
          return !!val;
        },
        then: (schema) => {
          if (field.type === 'array' || field.type === 'array-object' || field.type === 'array-string') {
            return schema.min(1, `${label} is required`);
          }
          if (field.type === 'autocomplete' || field.type === 'select' || field.type === 'attachment' || field.type === 'file') {
            return schema.required(`${label} is required`).nullable();
          }
          return schema.required(`${label} is required`);
        },
        otherwise: (schema) => schema.notRequired().nullable()
      });
    }

    return acc;
  }, {});

  return Yup.object().shape(shape);
};


export const setNestedValue = (obj, path, value) => {
  const keys = path.split('.');
  let current = obj;
  keys.forEach((key, index) => {
    if (index === keys.length - 1) {
      current[key] = value;
    } else {
      if (!current[key]) current[key] = {};
      current = current[key];
    }
  });
};

export const generateInitialValues = (fields) => {
  return fields.reduce((acc, field) => {
    if (!field || ['divider', 'section', 'label', 'heading'].includes(field.type)) return acc;
    const key = field._key || field.fieldName || field.name;
    if (!key) return acc;

    let value;
    if (field.type === 'objectDate' || field.type === 'time' || field.type === 'date') {
      value = field.defaultValue || null;
    } else if (field.type === 'boolean' || field.type === 'checkbox') {
      value = field.defaultValue ?? false;
    } else if (field.type === 'array' || field.type === 'array-object' || field.type === 'array-string' || field.type === 'dynamic-array') {
      value = field.defaultValue ?? [];
    } else if (field.type === 'attachment' || field.type === 'file') {
      value = field.defaultValue ?? (field.isSingleObject ? null : []);
    } else if (field.type === 'number') {
      value = field.defaultValue ?? '';
    } else {
      value = field.defaultValue ?? '';
    }

    if (key.includes('.')) {
      setNestedValue(acc, key, value);
    } else {
      acc[key] = value;
    }

    return acc;
  }, {});
};

export const processFields = (fields) => {
  return fields.map((f, idx) => ({
    ...f,
    _key: f.fieldName || f.name || `field_${idx}`
  }));
};


export const buildRequestPayload = (values) => {
  return values;
};

export const getChangedValues = (currentValues, initialValues) => {
  return Object.keys(currentValues).reduce((acc, key) => {
    const initialVal = initialValues[key];
    const currentVal = currentValues[key];

    const isDate = (val) => val && typeof val === 'object' && val.__type === 'Date';
    let hasChanged = false;

    if (isDate(currentVal) && isDate(initialVal)) {
      hasChanged = currentVal.iso !== initialVal.iso;
    } else if (Array.isArray(currentVal) && Array.isArray(initialVal)) {
      hasChanged = JSON.stringify(currentVal) !== JSON.stringify(initialVal);
    } else if (key === 'ACL' && typeof currentVal === 'object' && typeof initialVal === 'object') {
      hasChanged = JSON.stringify(currentVal) !== JSON.stringify(initialVal);
    } else {
      hasChanged = currentVal !== initialVal;
    }

    if (hasChanged) acc[key] = currentVal;
    return acc;
  }, {});
};
