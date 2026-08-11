
const splitString = (value) => {
    if (!value) return [];
    if (Array.isArray(value)) return value;
    if (typeof value !== 'string') return [value];

    return value.split(',').map(item => item.trim()).filter(item => item !== '');
};

export default splitString;
