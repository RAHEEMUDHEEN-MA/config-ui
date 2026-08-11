import React from 'react';
import RichTextViewer from 'ui-component/RichTextViewer';

const RichTextField = React.memo(({ item, value }) => {
  return <RichTextViewer value={value} title={item.label} />;
});

export default RichTextField;
