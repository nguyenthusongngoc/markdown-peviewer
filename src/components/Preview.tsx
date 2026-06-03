import React from 'react';

interface PreviewProps {
  parsedHtml: string;
}

const Preview: React.FC<PreviewProps> = ({ parsedHtml }) => {
  return (
    <div className="preview-wrap">
      <div className="toolbar">
        <i className="fa fa-free-code-camp" title="no-stack-dub-sack"></i> Previewer
      </div>
      <div
        id="preview"
        dangerouslySetInnerHTML={{ __html: parsedHtml }}
      />
    </div>
  );
};

export default Preview;
