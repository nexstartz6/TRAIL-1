
import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

type Page = 'login' | 'register';

const App: React.FC = () => {
  const { currentUser, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('login');

  const togglePage = () => {
    setCurrentPage(prev => (prev === 'login' ? 'register' : 'login'));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="w-16 h-16 border-4 border-t-transparent border-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {currentUser ? (
          <Dashboard />
        ) : (
          <>
            {currentPage === 'login' ? (
              <Login onTogglePage={togglePage} />
            ) : (
              <Register onTogglePage={togglePage} />
            )}
          </>
        )}
      </div>
    </main>
  );
};

export default App;