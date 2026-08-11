
const combineToArray = (formValues, sources) => {
    if (!sources || !Array.isArray(sources)) {
        return [];
    }

    return sources
        .map(fieldName => formValues[fieldName])
        .filter(value => value !== undefined && value !== null && value !== '');
};

export default combineToArray;
