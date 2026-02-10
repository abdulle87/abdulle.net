
import React, { useState } from 'react';
import { User, UserRole } from './types';
import { MOCK_USERS } from './constants';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import POSInterface from './components/POSInterface';
import InventoryTable from './components/InventoryTable';
import AIChatBot from './components/AIChatBot';
import { Lock, UserCheck, Shield, ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (role: UserRole) => {
    const user = MOCK_USERS.find(u => u.role === role);
    if (user) {
      setCurrentUser(user);
      // Set initial tab based on role
      if (role === UserRole.CASHIER) setActiveTab('pos');
      else if (role === UserRole.STORE_KEEPER) setActiveTab('inventory');
      else setActiveTab('dashboard');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6 bg-[url('https://picsum.photos/seed/luxury/1920/1080?grayscale&blur=10')] bg-cover bg-center">
        <div className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"></div>
        
        <div className="relative w-full max-w-md animate-in fade-in zoom-in duration-700">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-10 bg-charcoal text-center space-y-2">
              <h1 className="text-4xl font-serif font-bold text-gold tracking-widest uppercase">Xarrago</h1>
              <div className="h-px w-24 bg-gold mx-auto opacity-50"></div>
              <p className="text-slate-400 text-sm font-medium uppercase tracking-[0.2em] pt-2">Elite Management Portal</p>
            </div>
            
            <div className="p-10 space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center mb-6">Select Access Terminal</p>
                
                <button 
                  onClick={() => handleLogin(UserRole.ADMIN)}
                  className="w-full flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:border-gold hover:bg-gold/5 transition-all group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm group-hover:text-gold">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-slate-800">Administrator</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Full System Access</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-gold" />
                </button>

                <button 
                  onClick={() => handleLogin(UserRole.CASHIER)}
                  className="w-full flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:border-gold hover:bg-gold/5 transition-all group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm group-hover:text-gold">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-slate-800">Cashier Station</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">POS & Transactions</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-gold" />
                </button>

                <button 
                  onClick={() => handleLogin(UserRole.STORE_KEEPER)}
                  className="w-full flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:border-gold hover:bg-gold/5 transition-all group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm group-hover:text-gold">
                      <Lock className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-slate-800">Store Keeper</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Inventory Control</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-gold" />
                </button>
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-col items-center space-y-4">
                <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-bold uppercase">
                   <Shield className="w-3 h-3 text-gold" />
                   <span>Secured with 256-bit encryption</span>
                </div>
              </div>
            </div>
          </div>
          <p className="text-center text-white/40 text-[10px] mt-8 uppercase tracking-[0.3em] font-medium">
            &copy; 2024 Xarrago Luxury Collections Ltd.
          </p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'pos':
        return <POSInterface />;
      case 'inventory':
        return <InventoryTable />;
      case 'staff':
        return (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
             <h3 className="text-2xl font-serif font-bold text-slate-800 mb-6">Staff Management</h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {MOCK_USERS.map(u => (
                  <div key={u.id} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                       <span className="text-xl font-bold text-gold">{u.name[0]}</span>
                    </div>
                    <p className="font-bold text-slate-800">{u.name}</p>
                    <p className="text-xs text-slate-400 font-medium mb-3">{u.email}</p>
                    <span className="px-3 py-1 bg-charcoal text-white text-[10px] font-bold uppercase rounded-full tracking-widest">
                       {u.role.replace('_', ' ')}
                    </span>
                  </div>
                ))}
             </div>
          </div>
        );
      case 'ai-assistant':
        return <AIChatBot isInternal={currentUser.role !== UserRole.CASHIER} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout 
      user={currentUser} 
      onLogout={handleLogout} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
