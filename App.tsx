
import React, { useState, useMemo, useEffect } from 'react';
import Layout from './components/Layout';
import CourseCard from './components/CourseCard';
import CodeEditor from './components/CodeEditor';
import ChatInterface from './components/ChatInterface';
import Library from './components/Library';
import AuthPage from './components/AuthPage';
import { COURSES } from './data/courses';
import { Course, Lesson, ViewState, User } from './types';
import { ChevronLeft, MessageCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const App = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [viewState, setViewState] = useState<ViewState>(ViewState.DASHBOARD);
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  
  // Theme State
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Check for existing session and theme on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('devlearn_current_user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }

    const storedTheme = localStorage.getItem('devlearn_theme');
    if (storedTheme) {
      setIsDarkMode(storedTheme === 'dark');
    } else {
      // Default to dark
      setIsDarkMode(true);
    }

    setIsLoadingAuth(false);
  }, []);

  // Update HTML class when theme changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('devlearn_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('devlearn_theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('devlearn_current_user');
    setCurrentUser(null);
    setViewState(ViewState.DASHBOARD);
    setActiveCourse(null);
    setActiveLesson(null);
  };

  const handleCourseSelect = (course: Course) => {
    setActiveCourse(course);
    // Auto-select first lesson of first module
    if (course.modules.length > 0 && course.modules[0].lessons.length > 0) {
      setActiveLesson(course.modules[0].lessons[0]);
    }
    setViewState(ViewState.LEARNING);
  };

  const handleNavigate = (view: ViewState) => {
    setViewState(view);
    if (view === ViewState.DASHBOARD || view === ViewState.LIBRARY) {
      setActiveCourse(null);
      setActiveLesson(null);
      setShowHelp(false);
    }
  };

  // Determine Previous and Next lessons
  const lessonNavigation = useMemo(() => {
    if (!activeCourse || !activeLesson) return { prev: null, next: null };
    
    // Flatten all lessons in the course to a single array for easier navigation
    const allLessons = activeCourse.modules.reduce((acc, module) => {
      return [...acc, ...module.lessons];
    }, [] as Lesson[]);
    
    const currentIndex = allLessons.findIndex(l => l.id === activeLesson.id);
    
    return {
      prev: currentIndex > 0 ? allLessons[currentIndex - 1] : null,
      next: currentIndex !== -1 && currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null
    };
  }, [activeCourse, activeLesson]);

  if (isLoadingAuth) {
    return <div className="h-screen flex items-center justify-center text-gray-500 dark:text-slate-500">Loading...</div>;
  }

  // If not logged in, show Auth Page
  if (!currentUser) {
    return <AuthPage onLogin={handleLogin} />;
  }

  // DASHBOARD VIEW
  if (viewState === ViewState.DASHBOARD) {
    return (
      <Layout 
        activeView="DASHBOARD" 
        onNavigate={handleNavigate} 
        currentUser={currentUser}
        onLogout={handleLogout}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      >
        <div className="p-8 h-full overflow-y-auto custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            <div className="mb-10">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome back, {currentUser.name}</h1>
              <p className="text-gray-600 dark:text-slate-400">Pick up where you left off or start a new path.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
              {COURSES.map(course => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  onClick={handleCourseSelect} 
                />
              ))}
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // LIBRARY VIEW
  if (viewState === ViewState.LIBRARY) {
    return (
      <Layout 
        activeView="LIBRARY" 
        onNavigate={handleNavigate} 
        currentUser={currentUser}
        onLogout={handleLogout}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      >
        <Library />
      </Layout>
    );
  }

  // LEARNING VIEW (IDE STYLE) - Glassmorphism Applied
  return (
    <div className="h-screen w-full flex flex-col text-gray-900 dark:text-slate-200 overflow-hidden">
      {/* IDE Header */}
      <header className="h-14 border-b border-gray-200/50 dark:border-slate-700/30 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md flex items-center justify-between px-4 z-10 transition-colors">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => handleNavigate(ViewState.DASHBOARD)}
            className="flex items-center text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white transition-colors text-sm font-medium"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Dashboard
          </button>
          <div className="h-5 w-[1px] bg-gray-300 dark:bg-slate-700"></div>
          <div className="flex items-center gap-2">
             <span className="w-6 h-6 rounded flex items-center justify-center bg-gray-100 dark:bg-slate-800 text-lg border border-gray-200 dark:border-transparent">
                {activeCourse?.icon}
             </span>
             <span className="font-semibold text-gray-900 dark:text-white truncate max-w-[150px] md:max-w-xs">
               {activeCourse?.title}
             </span>
             <span className="text-gray-400 dark:text-slate-600">/</span>
             <span className="text-gray-600 dark:text-slate-300 truncate max-w-[150px]">
               {activeLesson?.title}
             </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
           <button 
             onClick={() => setShowHelp(!showHelp)}
             className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${showHelp ? 'bg-indigo-600/90 border-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'bg-gray-100/50 dark:bg-slate-800/50 border-gray-200/50 dark:border-slate-700/50 text-gray-600 dark:text-slate-300 hover:bg-gray-200/50 dark:hover:bg-slate-700/50'}`}
           >
             <MessageCircle className="w-4 h-4" />
             <span className="hidden sm:inline text-xs font-semibold">Help & Hints</span>
           </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Lesson Content */}
        <div className="w-full md:w-1/3 lg:w-[400px] border-r border-gray-200/50 dark:border-slate-700/30 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm flex flex-col transition-colors">
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
             <div className="prose prose-sm max-w-none dark:prose-invert 
                  prose-headings:text-gray-900 dark:prose-headings:text-white 
                  prose-p:text-gray-600 dark:prose-p:text-slate-300 
                  prose-pre:bg-gray-100/80 dark:prose-pre:bg-slate-950/50 
                  prose-pre:text-gray-800 dark:prose-pre:text-gray-200
                  prose-pre:border prose-pre:border-gray-200/50 dark:prose-pre:border-slate-800/50
                  prose-code:text-indigo-600 dark:prose-code:text-indigo-400">
                <ReactMarkdown>{activeLesson?.content || ''}</ReactMarkdown>
             </div>
          </div>
          {/* Navigation Buttons */}
          <div className="p-4 border-t border-gray-200/50 dark:border-slate-700/30 bg-white/30 dark:bg-slate-900/30 backdrop-blur-md flex items-center justify-between transition-colors">
             <button 
               onClick={() => lessonNavigation.prev && setActiveLesson(lessonNavigation.prev)}
               disabled={!lessonNavigation.prev}
               className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200/50 dark:border-slate-700/50 text-gray-600 dark:text-slate-400 text-sm hover:bg-white/50 dark:hover:bg-slate-800/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
             >
               <ArrowLeft className="w-4 h-4" />
               Previous
             </button>
             <button 
               onClick={() => lessonNavigation.next && setActiveLesson(lessonNavigation.next)}
               disabled={!lessonNavigation.next}
               className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600/90 text-white text-sm hover:bg-indigo-500 font-medium shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all"
             >
               Next Lesson
               <ArrowRight className="w-4 h-4" />
             </button>
          </div>
        </div>

        {/* Center: Code Editor */}
        <div className="flex-1 flex flex-col min-w-0 bg-white/20 dark:bg-slate-900/20 backdrop-blur-sm">
          {activeLesson && (
            <CodeEditor 
              key={activeLesson.id} // Re-mount on lesson change to reset code
              initialCode={activeLesson.initialCode} 
              language={activeLesson.language} 
            />
          )}
        </div>

        {/* Right: Help (Collapsible) */}
        {showHelp && (
          <div className="absolute right-0 top-14 bottom-0 w-full md:w-[400px] md:relative md:top-auto md:bottom-auto z-20 shadow-2xl md:shadow-none">
            <ChatInterface 
              activeLesson={activeLesson} 
              onClose={() => setShowHelp(false)} 
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
