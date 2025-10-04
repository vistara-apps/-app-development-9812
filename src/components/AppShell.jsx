import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Upload, History, MessageSquare, Trophy, User, Bell } from 'lucide-react';

export default function AppShell({ children, currentScreen, onScreenChange, feedbackCredits }) {
  const navItems = [
    { id: 'upload', label: 'Upload', icon: Upload },
    { id: 'history', label: 'History', icon: History },
    { id: 'feedback', label: 'Feedback', icon: MessageSquare },
    { id: 'leaderboard', label: 'Leaders', icon: Trophy },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Navigation */}
      <nav className="glass border-b border-border/50 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <div>
              <h1 className="text-xl font-semibold">HookProof</h1>
              <p className="text-xs text-text-muted">Test hooks before you publish</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-text-muted">Credits:</span>
              <span className="font-medium">{feedbackCredits}</span>
            </div>
            <div className="relative">
              <Bell className="w-5 h-5 text-text-muted" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"></div>
            </div>
            <ConnectButton />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="glass border-t border-border/50 p-4 md:hidden">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onScreenChange(item.id)}
                className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
                  isActive 
                    ? 'text-primary bg-primary/10' 
                    : 'text-text-muted hover:text-text hover:bg-surface-hover'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop Side Navigation */}
      <nav className="hidden md:block fixed left-4 top-1/2 -translate-y-1/2 glass rounded-lg p-4">
        <div className="flex flex-col space-y-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onScreenChange(item.id)}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
                  isActive 
                    ? 'text-primary bg-primary/10 shadow-glow' 
                    : 'text-text-muted hover:text-text hover:bg-surface-hover'
                }`}
                title={item.label}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}