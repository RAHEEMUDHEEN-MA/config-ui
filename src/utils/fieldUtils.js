// utils/fieldUtils.js
import { formatAmountWithComma } from './formatAmount';
import formatDateTime, { formatDateWithTime } from './formatDateTime';

export const getFieldSize = (size) => {
  const sizeMapping = {
    xxxs: 1,
    xxs: 2,
    xxsm: 2.5,
    xs: 3,
    sm: 4,
    md: 6,
    lg: 8,
    xl: 10,
    xxl: 12,
  };
  return sizeMapping[size] || 6;
};

export const getFormattedValue = (value, type, item) => {
  if (item?.render && typeof item.render === 'function') {
    return item.render(value);
  }

  // const value = data[item.fieldName];
  if (type === 'cash') return formatAmountWithComma(value);
  if (type === 'date') return formatDateTime(value);
  if (type === 'number') return value || 0;
  if (type === 'percentage') return value ? `${value.toFixed(2)}%` : '0%';
  if (type === 'dateTime') return formatDateWithTime(value);
  if (type === 'duration') return `${((value || 0) / 60).toFixed(2)} Hr`;
  if (type === 'distance') return `${((value || 0) / 1000).toFixed(2)} Km`;
  if (type === 'url' || type === 'redirect') return value ? '' : '';
  if (type === 'enum') return item?.valueMap?.[value] || value || '';
  if (type === 'boolean' || type === 'checkbox') {
    const isTrue = value === 'TRUE' || value === true || value === 1 || value === 'Yes';
    return isTrue ? 'Yes' : 'No';
  }

  if (Array.isArray(value)) {
    return value.join(', ');
  }

  if (type === 'object' && value && typeof value === 'object') {
    return JSON.stringify(value);
  }

  return value || '';
};

export const checkCondition = (cond, data, role) => {
  if (!cond) return true;

  if (cond.role) {
    if (Array.isArray(cond.role)) {
      return cond.role.includes(role);
    }
    return role === cond.role;
  }

  const value = data?.[cond.field];

  if ('equals' in cond) return value === cond.equals;
  if ('notEquals' in cond) return value !== cond.notEquals;
  if ('presence' in cond) return cond.presence ? !!value : !value;

  return true;
};

export const evaluateConditions = (config, data, role) => {
  if (!config) return true;
  if (config.field || config.role) {
    return checkCondition(config, data, role);
  }
  if (config.conditions) {
    const operator = config.operator || 'AND';
    return operator === 'AND'
      ? config.conditions.every((c) => checkCondition(c, data, role))
      : config.conditions.some((c) => checkCondition(c, data, role));
  }

  return true;
};

export const visibility = (item, data, role) => {
  const show = item.visibleOnly ? evaluateConditions(item.visibleOnly, data, role) : true;
  const hide = item.hideOnly ? evaluateConditions(item.hideOnly, data, role) : false;
  return show && !hide;
};

export const editabilty = (item, data, role) => {
  const show = item.editable?.editableOnly ? evaluateConditions(item.editable?.editableOnly, data, role) : true;
  // const hide = item.editableOnly ? evaluateConditions(item.editableOnly, data, role) : false;
  return show;
};