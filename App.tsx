
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SolutionsPage from './pages/SolutionsPage';
import UseCasesPage from './pages/UseCasesPage';
import DevelopersPage from './pages/DevelopersPage';
import CompanyPage from './pages/CompanyPage';
import ResourcesPage from './pages/ResourcesPage';
import DemoPage from './pages/DemoPage';
import OnboardingPage from './pages/OnboardingPage';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');

  const navigateTo = (view: string) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (currentView) {
      case 'solutions': return <SolutionsPage navigateTo={navigateTo} />;
      case 'use-cases': return <UseCasesPage navigateTo={navigateTo} />;
      case 'developers': return <DevelopersPage navigateTo={navigateTo} />;
      case 'company': return <CompanyPage navigateTo={navigateTo} />;
      case 'resources': return <ResourcesPage navigateTo={navigateTo} />;
      case 'demo': return <DemoPage navigateTo={navigateTo} />;
      case 'get-started': return <OnboardingPage type="get-started" navigateTo={navigateTo} />;
      case 'start-building': return <OnboardingPage type="start-building" navigateTo={navigateTo} />;
      default: return <HomePage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-solnx-purple/20 selection:text-solnx-purple">
      <Navbar navigateTo={navigateTo} currentView={currentView} />
      <main>
        {renderContent()}
      </main>
      <Footer navigateTo={navigateTo} />
    </div>
  );
};

export default App;
