import formatLabelId from './formatLabelId';
import combineToArray from './combineToArray';
import copyValue from './copyValue';
import constantValue from './constantValue';
import combineToObject from './combineToObject';
import splitString from './splitString';
import splitStringToObject from './splitStringToObject';


export const FORMATTERS = {
    formatLabelId: formatLabelId,
    combineToArray: combineToArray,
    copyValue: copyValue,
    constantValue: constantValue,
    combineToObject: combineToObject,
    splitString: splitString,
    splitStringToObject: splitStringToObject
};

/**
 * @typedef {keyof typeof FORMATTERS} FormatterType
 */

/**
 * Processes values based on autoGenerateMap configuration in items.
 * @param {Object} values - The current form values.
 * @param {Array} items - The form configuration items.
 * @returns {Object} - The processed values.
 */
export const processAutoGenerateMap = (values, items) => {
    const processedValues = { ...values };

    if (!items || !Array.isArray(items)) {
        return processedValues;
    }

    items.forEach(item => {
        const autoGenerateMap = item.formConfig?.autoGenerateMap || item.autoGenerateMap;

        if (autoGenerateMap) {
            if (Array.isArray(autoGenerateMap)) {
                autoGenerateMap.forEach(config => {
                    const { targetField, formatter, sourceFields, mapping } = config;

                    if (formatter) {
                        if (!FORMATTERS[formatter]) {
                            console.warn(`[AutoGenerateMap] Invalid formatter: "${formatter}". Available: ${Object.keys(FORMATTERS).join(', ')}`);
                            return;
                        }

                        if (formatter === 'combineToObject' && sourceFields && mapping) {
                            processedValues[targetField] = FORMATTERS[formatter](processedValues, sourceFields, mapping);
                        }
                    }
                });
            }
            else {
                Object.entries(autoGenerateMap).forEach(([targetField, config]) => {
                    const { formatter, sources } = config;

                    if (formatter) {
                        if (!FORMATTERS[formatter]) {
                            console.warn(`[AutoGenerateMap] Invalid formatter: "${formatter}" for field "${targetField}". Available: ${Object.keys(FORMATTERS).join(', ')}`);
                            return;
                        }

                        if (formatter === 'combineToArray' && sources && Array.isArray(sources)) {
                            processedValues[targetField] = FORMATTERS[formatter](processedValues, sources);
                        }
                        else if (formatter === 'formatLabelId') {
                            const sourceValue = processedValues[item.fieldName];
                            if (sourceValue) {
                                processedValues[targetField] = FORMATTERS[formatter](sourceValue);
                            }
                        }
                        else if (formatter === 'copyValue' && config.source) {
                            const sourceValue = processedValues[config.source];
                            if (sourceValue !== undefined && sourceValue !== null && sourceValue !== '') {
                                processedValues[targetField] = FORMATTERS[formatter](sourceValue);
                            }
                        }
                        else if (formatter === 'constantValue' && config.value !== undefined) {
                            processedValues[targetField] = FORMATTERS[formatter](config.value);
                        }
                        else if (formatter === 'splitString' && config.source) {
                            const sourceValue = processedValues[config.source];
                            processedValues[targetField] = FORMATTERS[formatter](sourceValue);
                        }
                        else if (formatter === 'splitStringToObject' && config.source) {
                            const sourceValue = processedValues[config.source];
                            processedValues[targetField] = FORMATTERS[formatter](sourceValue, config.itemKey, config.constants);
                        }
                    }
                });
            }
        }
    });

    return processedValues;
};
