import React from 'react';
import BasicValue from './components/BasicValue';
import ArrayValue from './components/ArrayValue';
import AddressValue from './components/AddressValue';
import DynamicArrayValue from './components/DynamicArrayValue';
import AttachmentValue from './components/AttachmentValue';

const ValueMapper = ({ item, data }) => {
    switch (item.type) {
        case 'attachment':
        case 'file':
            return <AttachmentValue item={item} data={data} />;
        case 'array':
        case 'array-object':
        case 'array-string':
            return <ArrayValue item={item} data={data} />;
        case 'address':
            return <AddressValue item={item} data={data} />;
        case 'dynamic-array':
            return <DynamicArrayValue item={item} data={data} />;
        default:
            return <BasicValue item={item} data={data} />;
    }
};

export default ValueMapper;

