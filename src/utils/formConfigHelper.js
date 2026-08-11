
export const getFormProperty = (field, propertyName) => {
    if (!field) return undefined;

    if (field.formConfig && field.formConfig[propertyName] !== undefined) {
        return field.formConfig[propertyName];
    }
    return field[propertyName];
};


export const isFieldEditable = (field) => {
    const editable = getFormProperty(field, 'editable');

    if (typeof editable === 'object' && editable !== null) {
        return editable.enabled === true;
    }

    return editable === true;
};


export const isFieldCreatable = (field) => {
    const creatable = getFormProperty(field, 'creatable');

    if (creatable === undefined) {
        return isFieldEditable(field);
    }

    return creatable === true;
};


export const isFieldRequired = (field) => {
    return getFormProperty(field, 'isRequired') === true;
};


export const getValidationRules = (field) => {
    const rules = {};

    const validationProps = [
        'isRequired',
        'minLength',
        'maxLength',
        'min',
        'max',
        'pattern',
        'patternMessage',
        'validation'
    ];

    validationProps.forEach(prop => {
        const value = getFormProperty(field, prop);
        if (value !== undefined) {
            rules[prop] = value;
        }
    });

    return rules;
};


export const hasValidation = (field) => {
    const rules = getValidationRules(field);
    return Object.keys(rules).length > 0;
};
