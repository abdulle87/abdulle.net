
import React from 'react';
import { UserRole, User } from '../types';
import { LayoutDashboard, ShoppingCart, Package, Users, MessageSquare, LogOut, ShieldCheck } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.ADMIN] },
    { id: 'pos', label: 'Point of Sale', icon: ShoppingCart, roles: [UserRole.ADMIN, UserRole.CASHIER] },
    { id: 'inventory', label: 'Inventory', icon: Package, roles: [UserRole.ADMIN, UserRole.STORE_KEEPER] },
    { id: 'staff', label: 'Staff Management', icon: Users, roles: [UserRole.ADMIN] },
    { id: 'ai-assistant', label: 'AI Assistant', icon: MessageSquare, roles: [UserRole.ADMIN, UserRole.CASHIER, UserRole.STORE_KEEPER] },
  ].filter(item => item.roles.includes(user.role));

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-charcoal text-white flex flex-col shadow-2xl z-20">
        <div className="p-8 border-b border-white/10">
          <h1 className="text-3xl font-serif font-bold text-gold tracking-widest uppercase">Xarrago</h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-tighter">Collection Management</p>
        </div>
        
        <nav className="flex-1 mt-6 px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                activeTab === item.id 
                  ? 'bg-gold text-white shadow-lg shadow-gold/20' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'group-hover:text-gold'}`} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/10 space-y-4">
          <div className="flex items-center space-x-3 px-2">
            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center border border-gold/30">
              <span className="text-gold font-bold">{user.name[0]}</span>
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate">{user.name}</p>
              <div className="flex items-center text-[10px] text-slate-400 uppercase tracking-wider">
                <ShieldCheck className="w-3 h-3 mr-1 text-gold" />
                {user.role.replace('_', ' ')}
              </div>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative bg-slate-50">
        <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-10 flex items-center justify-between px-8 shadow-sm">
          <h2 className="text-xl font-serif font-bold text-slate-800 capitalize">
            {activeTab.replace('-', ' ')}
          </h2>
          <div className="flex items-center space-x-4">
             <div className="bg-slate-100 px-3 py-1 rounded text-xs font-semibold text-slate-500 border border-slate-200">
                STATION: HQ_BRANCH_01
             </div>
          </div>
        </header>
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
