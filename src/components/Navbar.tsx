import React from 'react';
import { ShoppingCart, User, Store, BookOpen, Search, Menu, X, Landmark, RefreshCw } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  currentUser: UserType | null;
  onSwitchRole: () => void;
  activeTab: 'shop' | 'seller' | 'report';
  setActiveTab: (tab: 'shop' | 'seller' | 'report') => void;
  cartCount: number;
  onOpenCart: () => void;
  search: string;
  setSearch: (val: string) => void;
  onLogout: () => void;
  onLoginDemo: (email: string, role: 'buyer' | 'seller') => void;
}

export default function Navbar({
  currentUser,
  onSwitchRole,
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  search,
  setSearch,
  onLogout,
  onLoginDemo
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <nav className="bg-white text-brand-charcoal sticky top-0 z-40 border-b border-brand-beige shadow-sm font-sans" id="app-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo with Natural Tones layout */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setActiveTab('shop'); setMobileMenuOpen(false); }} id="nav-brand-logo">
            <div className="w-10 h-10 bg-brand-forest rounded-full flex items-center justify-center text-white shadow-sm transition-transform hover:scale-105 shrink-0">
              <Landmark className="w-5 h-5" />
            </div>
            <span className="font-serif font-bold text-2xl text-brand-dark-grey tracking-tight">
              Locally
            </span>
          </div>

          {/* Center search bar styled like Design HTML (only visible when in shop tab) */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            {activeTab === 'shop' && (
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-brand-muted" />
                </div>
                <input
                  type="text"
                  placeholder="Search local goods, weavers, farmers..."
                  className="block w-full pl-11 pr-4 py-2.5 bg-brand-sand border-none rounded-full text-sm text-brand-charcoal placeholder-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-forest/60 transition-shadow"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  id="navbar-search-input"
                />
              </div>
            )}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setActiveTab('shop')}
              className={`text-sm font-semibold transition-all px-3 py-2 rounded-lg ${activeTab === 'shop' ? 'text-brand-forest bg-brand-sand/70' : 'text-brand-medium hover:text-brand-forest hover:bg-brand-sand/30'}`}
              id="btn-nav-shop"
            >
              Shop Goods
            </button>
            <button
              onClick={() => setActiveTab('seller')}
              className={`flex items-center gap-1.5 text-sm font-semibold transition-all px-3 py-2 rounded-lg ${activeTab === 'seller' ? 'text-brand-forest bg-brand-sand/70' : 'text-brand-medium hover:text-brand-forest hover:bg-brand-sand/30'}`}
              id="btn-nav-seller"
            >
              <Store className="w-4 h-4" />
              Seller Portal
            </button>
            <button
              onClick={() => setActiveTab('report')}
              className={`flex items-center gap-1.5 text-sm font-semibold transition-all px-3 py-2 rounded-lg ${activeTab === 'report' ? 'text-brand-forest bg-brand-sand/70' : 'text-brand-medium hover:text-brand-forest hover:bg-brand-sand/30'}`}
              id="btn-nav-report"
            >
              <BookOpen className="w-4 h-4" />
              Engineering Report
            </button>

            {/* Cart Button with warm-brown badge */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 text-brand-dark-grey hover:bg-brand-sand/60 rounded-full transition-all"
              id="btn-nav-cart"
            >
              <ShoppingCart className="w-5.5 h-5.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-warm text-white font-bold text-[10px] w-5.5 h-5.5 rounded-full flex items-center justify-center shadow-xs animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Role Switcher & User Profile */}
            {currentUser ? (
              <div className="flex items-center gap-3 pl-4 border-l border-brand-beige" id="navbar-profile">
                <div className="text-right">
                  <div className="text-xs font-bold text-brand-dark-grey">{currentUser.name}</div>
                  <div className="text-[10px] font-mono text-brand-warm uppercase tracking-wider flex items-center justify-end gap-1 font-semibold">
                    <span>{currentUser.role}</span>
                    <button 
                      onClick={onSwitchRole} 
                      title="Switch Role Demo" 
                      className="p-1 hover:text-brand-forest rounded-md hover:bg-brand-sand text-brand-muted transition-colors cursor-pointer"
                      id="btn-role-switcher"
                    >
                      <RefreshCw className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <div className="w-9 h-9 rounded-full bg-brand-sand border border-brand-beige flex items-center justify-center text-brand-forest font-bold text-sm">
                  {currentUser.name.charAt(0)}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 pl-2" id="navbar-login-actions">
                <button
                  onClick={() => onLoginDemo("buyer@locally.com", "buyer")}
                  className="text-xs font-semibold text-brand-forest hover:text-white border border-brand-forest px-3 py-1.5 rounded-lg hover:bg-brand-forest transition cursor-pointer"
                  id="btn-login-buyer"
                >
                  Login Demo
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-3">
            {/* Cart icon in mobile header */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-brand-dark-grey hover:bg-brand-sand/60 rounded-full transition-all"
              id="btn-mobile-cart"
            >
              <ShoppingCart className="w-5.5 h-5.5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-brand-warm text-white text-[9px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-brand-medium hover:text-brand-forest rounded-lg hover:bg-brand-sand/60 focus:outline-none"
              id="btn-mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-brand-beige px-3 pt-2 pb-5 space-y-2 shadow-inner" id="mobile-navigation-menu">
          {/* Mobile Search */}
          {activeTab === 'shop' && (
            <div className="py-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-brand-muted" />
                </div>
                <input
                  type="text"
                  placeholder="Search local goods..."
                  className="block w-full pl-10 pr-3 py-2 bg-brand-sand border-none rounded-full text-sm text-brand-charcoal placeholder-brand-muted focus:ring-2 focus:ring-brand-forest/60 focus:outline-none"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  id="mobile-search-input"
                />
              </div>
            </div>
          )}

          <button
            onClick={() => { setActiveTab('shop'); setMobileMenuOpen(false); }}
            className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-semibold ${activeTab === 'shop' ? 'bg-brand-sand text-brand-forest' : 'text-brand-medium hover:bg-brand-sand/50 hover:text-brand-forest'}`}
            id="mobile-link-shop"
          >
            Shop Goods
          </button>
          <button
            onClick={() => { setActiveTab('seller'); setMobileMenuOpen(false); }}
            className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-semibold ${activeTab === 'seller' ? 'bg-brand-sand text-brand-forest' : 'text-brand-medium hover:bg-brand-sand/50 hover:text-brand-forest'}`}
            id="mobile-link-seller"
          >
            Seller Portal
          </button>
          <button
            onClick={() => { setActiveTab('report'); setMobileMenuOpen(false); }}
            className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-semibold ${activeTab === 'report' ? 'bg-brand-sand text-brand-forest' : 'text-brand-medium hover:bg-brand-sand/50 hover:text-brand-forest'}`}
            id="mobile-link-report"
          >
            Engineering Report
          </button>

          {/* User Status / Action inside Mobile Menu */}
          {currentUser ? (
            <div className="pt-4 pb-2 border-t border-brand-beige px-3 flex items-center justify-between" id="mobile-user-status">
              <div>
                <div className="text-sm font-bold text-brand-dark-grey">{currentUser.name}</div>
                <div className="text-[10px] font-mono text-brand-warm uppercase tracking-wider font-semibold">{currentUser.role}</div>
              </div>
              <button
                onClick={() => { onSwitchRole(); setMobileMenuOpen(false); }}
                className="text-xs bg-brand-sand border border-brand-beige text-brand-forest px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-brand-forest hover:text-white transition-all cursor-pointer font-semibold"
                id="btn-mobile-switch-role"
              >
                <RefreshCw className="w-3 h-3" />
                Switch Role
              </button>
            </div>
          ) : (
            <div className="pt-4 border-t border-brand-beige px-3" id="mobile-login-actions">
              <button
                onClick={() => { onLoginDemo("buyer@locally.com", "buyer"); setMobileMenuOpen(false); }}
                className="w-full text-center bg-brand-forest text-white font-semibold py-2 rounded-lg hover:bg-brand-forest-dark transition cursor-pointer"
                id="btn-mobile-login"
              >
                Login Demo
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
