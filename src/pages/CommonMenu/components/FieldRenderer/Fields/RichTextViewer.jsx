import React from 'react';

const RichTextField = React.memo(({ item, value }) => {
  return <RichTextViewer value={value} title={item.label} />;
});

export default RichTextField;
