
import React, { useState } from 'react';
import { Book, Chapter, GlossaryItem } from '../types';

interface LayoutProps {
  book: Book;
  activeChapterId: string;
  onChapterChange: (id: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ book, activeChapterId, onChapterChange }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const isGlossaryActive = activeChapterId === 'glossary';

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar - Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} no-print overflow-y-auto`}>
        <div className="p-6">
          <h1 className="text-xl font-bold border-b border-slate-700 pb-4 mb-6">
            Guia de Cibersegurança
          </h1>
          <nav className="space-y-1">
            {book.chapters.map((chapter) => (
              <button
                key={chapter.id}
                onClick={() => {
                  onChapterChange(chapter.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeChapterId === chapter.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {chapter.title}
              </button>
            ))}
            <div className="pt-4 border-t border-slate-700 mt-4">
              <button
                onClick={() => {
                  onChapterChange('glossary');
                  setIsSidebarOpen(false);
                }}
                className={`w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isGlossaryActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                Glossário de Termos
              </button>
            </div>
          </nav>
        </div>
        <div className="mt-auto p-6 bg-slate-900 border-t border-slate-800">
          <p className="text-xs text-slate-500">Autor</p>
          <p className="text-sm font-semibold">{book.author}</p>
          <a href={`https://${book.site}`} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:underline">
            {book.site}
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-white">
        {/* Mobile Header */}
        <header className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center no-print">
          <span className="font-bold text-sm">Cibersegurança: Guia Prático</span>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 bg-slate-800 rounded">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isSidebarOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'} />
            </svg>
          </button>
        </header>

        {/* Action Bar */}
        <div className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center z-40 no-print">
          <div className="flex items-center space-x-2 text-slate-500 text-sm">
            <span>Guia Prático</span>
            <span>/</span>
            <span className="text-slate-900 font-medium">
              {isGlossaryActive ? 'Glossário' : book.chapters.find(c => c.id === activeChapterId)?.title}
            </span>
          </div>
          <button 
            onClick={() => window.print()}
            className="flex items-center space-x-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>Imprimir / PDF</span>
          </button>
        </div>

        {/* Chapter or Glossary Rendering */}
        <div className="max-w-4xl mx-auto px-6 py-12 md:py-20 content-area">
          {isGlossaryActive ? (
            <GlossaryContent glossary={book.glossary} />
          ) : (
            <ChapterContent chapter={book.chapters.find(c => c.id === activeChapterId)!} />
          )}
          
          {/* Navigation Buttons */}
          <div className="mt-20 pt-10 border-t border-slate-100 flex justify-between no-print">
            {!isGlossaryActive && activeChapterId !== book.chapters[0].id && (
              <button 
                onClick={() => onChapterChange(book.chapters[book.chapters.findIndex(c => c.id === activeChapterId) - 1].id)}
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span>Capítulo Anterior</span>
              </button>
            )}
            
            {isGlossaryActive && (
                <button 
                    onClick={() => onChapterChange(book.chapters[book.chapters.length - 1].id)}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>Último Capítulo</span>
                </button>
            )}

            {!isGlossaryActive && (
              <button 
                onClick={() => {
                  const currentIndex = book.chapters.findIndex(c => c.id === activeChapterId);
                  if (currentIndex === book.chapters.length - 1) {
                    onChapterChange('glossary');
                  } else {
                    onChapterChange(book.chapters[currentIndex + 1].id);
                  }
                }}
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium ml-auto"
              >
                <span>{activeChapterId === book.chapters[book.chapters.length - 1].id ? 'Ver Glossário' : 'Próximo Capítulo'}</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Print Cover Page (hidden on screen) */}
        <div className="hidden print-only p-20 text-center min-h-screen flex flex-col justify-center border-[20px] border-slate-900">
          <h1 className="text-5xl font-black text-slate-900 mb-10 leading-tight">
            {book.title}
          </h1>
          <p className="text-2xl text-slate-600 mb-20 italic font-light">
            Um Guia Prático para Pessoas, Empresas e Desenvolvedores
          </p>
          <div className="mt-auto">
            <p className="text-xl font-bold uppercase tracking-widest text-slate-900">{book.author}</p>
            <p className="text-lg text-slate-500">{book.site}</p>
          </div>
        </div>
      </main>
    </div>
  );
};

const GlossaryContent: React.FC<{ glossary: GlossaryItem[] }> = ({ glossary }) => {
  // Sort glossary items just in case
  const sortedGlossary = [...glossary].sort((a, b) => a.term.localeCompare(b.term));
  
  // Group by first letter
  const groups: { [key: string]: GlossaryItem[] } = {};
  sortedGlossary.forEach(item => {
    const letter = item.term.charAt(0).toUpperCase();
    if (!groups[letter]) groups[letter] = [];
    groups[letter].push(item);
  });

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
        Glossário de Termos
      </h2>
      <p className="text-lg text-slate-600 mb-12">
        Uma lista completa com as definições simples e diretas dos principais termos técnicos abordados neste guia.
      </p>

      <div className="space-y-12">
        {Object.keys(groups).sort().map(letter => (
          <div key={letter} className="relative">
            <div className="sticky top-16 md:top-20 bg-white/90 backdrop-blur py-4 z-10 border-b border-slate-100 mb-6">
               <span className="text-4xl font-black text-blue-600/20">{letter}</span>
            </div>
            <div className="space-y-8">
              {groups[letter].map((item, idx) => (
                <div key={idx} className="group">
                  <dt className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                    {item.term}
                  </dt>
                  <dd className="text-slate-600 leading-relaxed md:text-lg">
                    {item.definition}
                  </dd>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ChapterContent: React.FC<{ chapter: Chapter }> = ({ chapter }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
        {chapter.title}
      </h2>
      <p className="text-lg md:text-xl text-slate-600 mb-12 leading-relaxed font-light italic border-l-4 border-blue-500 pl-6">
        {chapter.content}
      </p>

      <div className="space-y-12">
        {chapter.subSections.map((section, idx) => (
          <section key={idx} className="group">
            <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-4 flex items-center">
              <span className="w-8 h-1 bg-blue-200 mr-4 group-hover:w-12 transition-all duration-300"></span>
              {section.title}
            </h3>
            <div className="text-slate-700 leading-relaxed whitespace-pre-wrap md:text-lg">
              {section.text}
            </div>
            
            {(section.alert || section.tip) && (
              <div className="mt-6 space-y-4">
                {section.alert && (
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-bold text-red-800 uppercase tracking-wider">Atenção</p>
                        <p className="text-sm text-red-700 mt-1 italic">{section.alert}</p>
                      </div>
                    </div>
                  </div>
                )}
                {section.tip && (
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM14.243 14.243a1 1 0 10-1.414-1.414l-.707.707a1 1 0 101.414 1.414l.707-.707zM6.464 14.243a1 1 0 10-1.414-1.414l-.707.707a1 1 0 101.414 1.414l.707-.707z" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-bold text-blue-800 uppercase tracking-wider">Dica Prática</p>
                        <p className="text-sm text-blue-700 mt-1">{section.tip}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
};

export default Layout;
