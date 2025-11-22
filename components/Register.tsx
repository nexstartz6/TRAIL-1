
import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import Card from './Card';
import Input from './Input';
import Button from './Button';

interface RegisterProps {
  onTogglePage: () => void;
}

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);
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


const Register: React.FC<RegisterProps> = ({ onTogglePage }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isHuman, setIsHuman] = useState(false);
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  
  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!isHuman) {
        setError("Please verify that you are human.");
        return;
    }

    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setStep(2);
  };
  
  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (otp !== generatedOtp) {
      setError("Invalid OTP. Please try again.");
      return;
    }
    
    setIsLoading(true);
    try {
      await register(name, email, password);
      alert('Registration successful! Please log in.');
      onTogglePage(); // Switch to login page
    } catch (err: any) {
      setError(err.message || 'Failed to register.');
      setStep(1); // Go back to details form on error
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      {step === 1 && (
        <>
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-slate-800">Create an Account</h1>
            <p className="text-slate-500">Join our platform today!</p>
          </div>
          <form onSubmit={handleDetailsSubmit} className="space-y-4">
            {error && <p className="bg-red-100 text-red-700 p-3 rounded-md text-sm">{error}</p>}
            <Input id="name" label="Full Name" type="text" value={name} onChange={e => setName(e.target.value)} required icon={<UserIcon />}/>
            <Input id="email" label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} required icon={<AtIcon />}/>
            <Input id="password" label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required icon={<LockIcon />}/>
            <Input id="confirmPassword" label="Confirm Password" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required icon={<LockIcon />}/>
            
            <div className="flex items-center">
              <input
                id="human-verify"
                type="checkbox"
                checked={isHuman}
                onChange={(e) => setIsHuman(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="human-verify" className="ml-2 block text-sm text-gray-900">
                I am a human
              </label>
            </div>
            
            <Button type="submit">Continue</Button>
            <p className="text-center text-sm text-slate-500">
              Already have an account?{' '}
              <button type="button" onClick={onTogglePage} className="font-medium text-blue-600 hover:underline">
                Sign in
              </button>
            </p>
          </form>
        </>
      )}
      
      {step === 2 && (
         <>
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-slate-800">Verify Your Account</h1>
            <p className="text-slate-500">Enter the 6-digit code we "sent" to your email.</p>
          </div>
          <div className="bg-blue-50 border-l-4 border-blue-500 text-blue-700 p-4 rounded-md my-4" role="alert">
            <p className="font-bold">Demonstration Only</p>
            <p>Your verification OTP is: <strong className="tracking-widest">{generatedOtp}</strong></p>
          </div>
          <form onSubmit={handleOtpSubmit} className="space-y-6">
            {error && <p className="bg-red-100 text-red-700 p-3 rounded-md text-sm">{error}</p>}
            <Input id="otp" label="One-Time Password (OTP)" type="text" value={otp} onChange={e => setOtp(e.target.value)} required maxLength={6} />
            <Button type="submit" isLoading={isLoading}>Verify & Create Account</Button>
            <p className="text-center text-sm text-slate-500">
              Wrong details?{' '}
              <button type="button" onClick={() => { setStep(1); setError(''); }} className="font-medium text-blue-600 hover:underline">
                Go back
              </button>
            </p>
          </form>
        </>
      )}
    </Card>
  );
};

export default Register;