
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import Card from './Card';
import Input from './Input';
import Button from './Button';

interface LoginProps {
  onTogglePage: () => void;
}

const AtIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
    </svg>
);

const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);


const Login: React.FC<LoginProps> = ({ onTogglePage }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await login(email, password);
      // Success state is handled by the App component re-rendering
    } catch (err: any) {
      setError(err.message || 'Failed to login.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Welcome Back!</h1>
        <p className="text-slate-500">Sign in to continue to your account.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && <p className="bg-red-100 text-red-700 p-3 rounded-md text-sm">{error}</p>}
        <Input
          id="email"
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          icon={<AtIcon />}
        />
        <Input
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          icon={<LockIcon />}
        />
        <Button type="submit" isLoading={isLoading}>
          Sign In
        </Button>
        <p className="text-center text-sm text-slate-500">
          Don't have an account?{' '}
          <button type="button" onClick={onTogglePage} className="font-medium text-blue-600 hover:underline">
            Sign up
          </button>
        </p>
      </form>
    </Card>
  );
};

export default Login;