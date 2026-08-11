
const combineToObject = (values, sourceFields, mapping) => {
    const result = {};

    Object.entries(mapping).forEach(([targetKey, sourceField]) => {
        const value = values[sourceField];
        if (value !== undefined && value !== null && value !== '') {
            result[targetKey] = value;
        }
    });

    return Object.keys(result).length > 0 ? result : null;
};

export default combineToObject;
