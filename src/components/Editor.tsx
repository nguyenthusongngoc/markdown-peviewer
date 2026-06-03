import React from 'react';

interface EditorProps {
  markdown: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const Editor: React.FC<EditorProps> = ({ markdown, onChange }) => {
  return (
    <div className="editor-wrap">
      <div className="toolbar">
        <i className="fa fa-free-code-camp" title="no-stack-dub-sack"></i> Editor
      </div>
      <textarea
        id="editor"
        value={markdown}
        onChange={onChange}
        typeof="text"
      />
    </div>
  );
};

export default Editor;
