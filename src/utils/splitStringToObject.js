
const splitStringToObject = (value, key = 'id') => {
    if (!value) return [];

    let arrayValues = [];
    if (Array.isArray(value)) {
        arrayValues = value;
    } else if (typeof value === 'string') {
        arrayValues = value.split(',').map(item => item.trim()).filter(item => item !== '');
    } else {
        return [value];
    }

    return arrayValues.map(item => {
        if (typeof item === 'object') return item;
        return { [key]: item };
    });
};

export default splitStringToObject;
