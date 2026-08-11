import React from 'react';
import FilePreviewField from 'ui-component/FilePreviewField';

const MediaField = React.memo(({ item, value }) => {
  return (
    <FilePreviewField
      imageSrc={value}
      label={item.label}
      fieldName={item.fieldName}
    />
  );
});

export default MediaField;
