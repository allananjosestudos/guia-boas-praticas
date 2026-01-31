
import React, { useState } from 'react';
import Layout from './components/Layout';
import { BOOK_CONTENT } from './constants';

const App: React.FC = () => {
  const [activeChapterId, setActiveChapterId] = useState(BOOK_CONTENT.chapters[0].id);

  return (
    <Layout 
      book={BOOK_CONTENT} 
      activeChapterId={activeChapterId} 
      onChapterChange={setActiveChapterId} 
    />
  );
};

export default App;
