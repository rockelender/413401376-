
import React from 'react';
import { X, LogIn, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Language, translations } from '../translations';

interface AccountDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  isLoggedIn: boolean;
  onLogout: () => void;
}

const AccountDrawer: React.FC<AccountDrawerProps> = ({ isOpen, onClose, language, isLoggedIn, onLogout }) => {
  const navigate = useNavigate();
  const t = translations[language].account;

  const handleLoginClick = () => {
    onClose();
    navigate('/login');
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[150] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[160] shadow-2xl transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-10">
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-2xl font-black text-black tracking-tight">{t.title}</h2>
            <button 
              onClick={onClose}
              className="w-10 h-10 rounded-full border border-blue-600 flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            {!isLoggedIn ? (
              <>
                <button 
                  onClick={handleLoginClick}
                  className="w-full bg-[#111111] text-white py-5 rounded-full flex items-center justify-center space-x-3 text-xs font-black uppercase tracking-[0.2em] hover:bg-black transition-all shadow-xl"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{t.login}</span>
                </button>
                
                <button 
                  className="w-full bg-[#f2f2f2] text-black py-5 rounded-full text-xs font-black uppercase tracking-[0.2em] hover:bg-gray-200 transition-all"
                >
                  {t.register}
                </button>
              </>
            ) : (
              <>
                <button 
                  className="w-full bg-[#111111] text-white py-5 rounded-full flex items-center justify-center space-x-3 text-xs font-black uppercase tracking-[0.2em] hover:bg-black transition-all shadow-xl"
                >
                  <span>{t.myAccountBtn}</span>
                </button>
                
                <button 
                  onClick={onLogout}
                  className="w-full bg-[#f2f2f2] border border-blue-600 text-black py-5 rounded-full flex items-center justify-center space-x-3 text-xs font-black uppercase tracking-[0.2em] hover:bg-blue-50 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t.logout}</span>
                </button>
              </>
            )}
          </div>
          
          <div className="mt-auto opacity-20 text-center">
            <span className="text-[10px] font-black tracking-[0.5em] uppercase text-black">SEANDSP ACCOUNT</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default AccountDrawer;
