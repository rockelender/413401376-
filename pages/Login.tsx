
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Language, translations } from '../translations';
import Button from '../components/Button';

interface LoginProps {
  language: Language;
  onLoginSuccess: () => void;
}

const Login: React.FC<LoginProps> = ({ language, onLoginSuccess }) => {
  const navigate = useNavigate();
  const t = translations[language].account;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white pt-40 pb-20 flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black italic uppercase tracking-tighter text-black mb-4">{t.login}</h1>
          <p className="text-gray-400 font-medium tracking-wide">{t.noAccount} <button className="text-blue-600 font-bold hover:underline">{t.signUp}</button></p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-4">{t.email}</label>
            <input 
              type="email" 
              required 
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 outline-none focus:border-blue-500 transition-colors text-sm font-medium" 
              placeholder="user@seandsp.com"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between px-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">{t.password}</label>
              <button type="button" className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline">{t.forgot}</button>
            </div>
            <input 
              type="password" 
              required 
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 outline-none focus:border-blue-500 transition-colors text-sm font-medium" 
              placeholder="••••••••"
            />
          </div>

          <Button type="submit" size="lg" className="w-full py-6 rounded-2xl shadow-2xl mt-4">
            {t.signIn}
          </Button>
        </form>

        <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-center space-x-8 opacity-40">
           <svg width="24" height="24" viewBox="0 0 24 24" fill="black"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-1.928 4.176-1.224 1.224-3.136 2.52-6.528 2.52-5.352 0-9.624-4.32-9.624-9.672 0-5.352 4.272-9.672 9.624-9.672 2.896 0 5.048 1.136 6.64 2.632l2.32-2.32c-2.144-2.048-4.904-3.64-8.96-3.64-7.24 0-13.136 5.856-13.136 13.04s5.896 13.04 13.136 13.04c3.92 0 6.88-1.288 9.32-3.84 2.416-2.416 3.176-5.8 3.176-8.52 0-.808-.072-1.576-.2-2.288h-12.28z"/></svg>
           <svg width="24" height="24" viewBox="0 0 24 24" fill="black"><path d="M16.365 1.43c-1.14 0-2.29.54-2.885 1.346-.595.807-.79 1.87-.635 2.875 1.15-.025 2.22-.58 2.805-1.37.585-.79.79-1.89.63-2.85h.085zM12.985 5.92c-1.33.02-2.35.88-2.91 1.28-.56.4-1.57.46-2.16.29-.62-.17-1.54-.42-2.58-.21-1.04.21-2.27.79-2.98 2.06-.71 1.27-1.02 3.01-.5 5.08.52 2.07 1.83 4.67 3.51 6.13.73.63 1.54 1.14 2.4 1.14h.04c.83 0 1.26-.41 1.88-.41s1.05.41 1.88.41h.04c.86 0 1.67-.51 2.4-1.14 1.68-1.46 2.99-4.06 3.51-6.13.52-2.07.21-3.81-.5-5.08-.71-1.27-1.94-1.85-2.98-2.06-1.04-.21-1.96.04-2.58.21-.59.17-1.6.11-2.16-.29-.56-.4-1.58-1.26-2.91-1.28z"/></svg>
        </div>
      </div>
    </div>
  );
};

export default Login;
