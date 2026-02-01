
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import { storageService } from './services/storageService';
import { ViewState, User, UserRole } from './types';
import Dashboard from './components/Dashboard';
import ShopManager from './components/ShopManager';
import ProductManager from './components/ProductManager';
import Marketplace from './components/Marketplace';
import OrderManager from './components/OrderManager';
import Login from './components/Login';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>('MARKETPLACE');
  const [currentUser, setCurrentUser] = useState<User | null>(storageService.getCurrentUser());

  useEffect(() => {
    if (!currentUser) {
      setActiveView('LOGIN');
    } else if (currentUser.role === UserRole.ADMIN && activeView === 'MARKETPLACE') {
      setActiveView('DASHBOARD');
    } else if (currentUser.role === UserRole.CUSTOMER && activeView === 'DASHBOARD') {
      setActiveView('MARKETPLACE');
    }
  }, [currentUser]);

  const handleLogout = () => {
    storageService.setCurrentUser(null);
    setCurrentUser(null);
    setActiveView('LOGIN');
  };

  const renderView = () => {
    switch (activeView) {
      case 'LOGIN':
        return <Login onLogin={(user) => setCurrentUser(user)} />;
      case 'DASHBOARD':
        return <Dashboard />;
      case 'SHOPS':
        return <ShopManager />;
      case 'PRODUCTS':
        return <ProductManager />;
      case 'MARKETPLACE':
        return <Marketplace customer={currentUser!} />;
      case 'ORDERS':
        return <OrderManager user={currentUser!} />;
      default:
        return <div className="p-10 text-center text-slate-400">View under construction...</div>;
    }
  };

  return (
    <Layout 
      activeView={activeView} 
      onViewChange={setActiveView} 
      currentUser={currentUser}
      onLogout={handleLogout}
    >
      {renderView()}
    </Layout>
  );
};

export default App;
