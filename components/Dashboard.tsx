import React from 'react';
import { useAuth } from '../hooks/useAuth';
import Card from './Card';

const Dashboard: React.FC = () => {
  const { currentUser, logout } = useAuth();

  // This check is technically redundant since App.tsx only renders Dashboard when currentUser exists,
  // but it's good practice for component robustness.
  if (!currentUser) {
    return null; 
  }

  // Create a base64 encoded string of the user data to pass as a query param
  // This simulates connecting user data to an external website
  const userData = btoa(JSON.stringify(currentUser));
  const websiteUrl = `https://example.com/profile?user_data=${userData}`;

  return (
    <Card>
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
        <div>
          <p className="text-slate-600 text-lg">
            Welcome, <span className="font-semibold text-blue-600">{currentUser.name}!</span>
          </p>
          <p className="text-sm text-slate-500 font-mono mt-1 break-all">{currentUser.id}</p>
        </div>
      </div>
      
      <div className="mt-6 pt-6 border-t border-slate-200">
        <h2 className="text-xl font-semibold text-slate-700 text-center mb-4">Hosted User Data</h2>
        <div className="bg-slate-50 p-4 rounded-lg text-left space-y-2 text-sm border border-slate-200">
            <div>
                <span className="font-semibold text-slate-600 w-20 inline-block">User ID:</span>
                <span className="ml-2 text-slate-800 font-mono break-all">{currentUser.id}</span>
            </div>
             <div>
                <span className="font-semibold text-slate-600 w-20 inline-block">Name:</span>
                <span className="ml-2 text-slate-800">{currentUser.name}</span>
            </div>
            <div>
                <span className="font-semibold text-slate-600 w-20 inline-block">Email:</span>
                <span className="ml-2 text-slate-800">{currentUser.email}</span>
            </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-slate-200 text-center">
        <h2 className="text-xl font-semibold text-slate-700 mb-4">External Site Connection</h2>
        <p className="text-sm text-slate-500 mb-4">This link simulates connecting to an external site with your data.</p>
        
        <div className="bg-blue-50 border-l-4 border-blue-500 text-blue-700 p-4 rounded-md my-4 text-left" role="alert">
          <p><span className="font-bold">Info:</span> The "Link to Website" feature has been added and is active.</p>
        </div>
        
        <a
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Share your profile data with example.com"
            className="inline-block w-full sm:w-auto bg-blue-600 text-white font-bold py-2 px-6 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150"
        >
            Visit My Website
        </a>
      </div>

      <div className="mt-6 pt-6 border-t border-slate-200 text-center">
        <button
          onClick={logout}
          className="w-full sm:w-auto bg-slate-600 text-white font-bold py-2 px-6 rounded-md hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition duration-150"
        >
          Log Out
        </button>
      </div>
    </Card>
  );
};

export default Dashboard;