import { useState } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import Editor from './components/Editor';
import Preview from './components/Preview';
import { defaultMarkdown } from './data/defaultMarkdown';
import './App.css';

// Configure marked to render carriage returns as <br>
marked.setOptions({
  breaks: true,
  gfm: true
});

function App() {
  const [markdown, setMarkdown] = useState<string>(defaultMarkdown);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMarkdown(e.target.value);
  };

  // Parse markdown asynchronously or synchronously depending on marked version.
  // In marked v4+, marked.parse can be synchronous if async options aren't used.
  const rawHtml = marked.parse(markdown) as string;
  const safeHtml = DOMPurify.sanitize(rawHtml);

  return (
    <div className="app-container">
      <h1 className="app-title">Markdown Previewer</h1>
      <div className="workspace">
        <Editor markdown={markdown} onChange={handleChange} />
        <Preview parsedHtml={safeHtml} />
      </div>
    </div>
  );
}

export default App;
