'use client';
import { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  User, 
  Package, 
  ShoppingCart,
  Settings,
  LogOut,
  Search,
  Grid3x3,
  ChevronDown,
  Home,
  Heart
} from 'lucide-react';

export default function Navbar({ categories = [] }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'REMATE OKUO';

  // Detectar scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cerrar menús al hacer clic fuera
  useEffect(() => {
    const handleClick = () => {
      setCategoriesOpen(false);
      setProfileOpen(false);
    };
    if (categoriesOpen || profileOpen) {
      document.addEventListener('click', handleClick);
      return () => document.removeEventListener('click', handleClick);
    }
  }, [categoriesOpen, profileOpen]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-lg shadow-lg' 
        : 'bg-white border-b'
    }`}>
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="relative hover:rotate-[360deg] transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl blur-md opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-indigo-600 to-purple-600 p-2.5 rounded-xl">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hidden sm:block">
              {siteName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Home */}
            <a
              href="/"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors font-medium"
            >
              <Home className="w-4 h-4" />
              Inicio
            </a>

            {/* Categorías Dropdown */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCategoriesOpen(!categoriesOpen);
                  setProfileOpen(false);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors font-medium"
              >
                <Grid3x3 className="w-4 h-4" />
                Categorías
                <ChevronDown className={`w-4 h-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Mega Menu de Categorías */}
              {categoriesOpen && (
                <div className="absolute top-full mt-2 left-0 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-fade-in">
                  <div className="p-2">
                    <a
                      href="/#productos"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-50 transition-colors group"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Grid3x3 className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Todas</p>
                        <p className="text-xs text-gray-500">Ver todo</p>
                      </div>
                    </a>

                    {categories.length > 0 ? (
                      categories.map((cat) => (
                        <a
                          key={cat.slug}
                          href={`/?cat=${cat.slug}`}
                          className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all group"
                        >
                          <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                            <span className="text-lg">
                              {cat.name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 group-hover:text-indigo-600">
                              {cat.name}
                            </p>
                            <p className="text-xs text-gray-500">Ver productos</p>
                          </div>
                        </a>
                      ))
                    ) : (
                      <p className="px-4 py-3 text-sm text-gray-500">
                        No hay categorías disponibles
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Ofertas */}
            <a
              href="/#productos"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-700 hover:text-orange-600 hover:bg-orange-50 transition-colors font-medium"
            >
              <Heart className="w-4 h-4" />
              Ofertas
            </a>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            {/* Search Button (Desktop) */}
            <button className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors">
              <Search className="w-5 h-5" />
            </button>

            {/* Cart Button */}
            <button className="relative p-2 rounded-xl text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                0
              </span>
            </button>

            {/* Profile Dropdown */}
            <div className="relative hidden lg:block">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setProfileOpen(!profileOpen);
                  setCategoriesOpen(false);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
              >
                <User className="w-5 h-5" />
                <ChevronDown className={`w-4 h-4 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
              </button>

              {profileOpen && (
                <div className="absolute top-full mt-2 right-0 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-fade-in">
                  <div className="p-2">
                    <a
                      href="/admin"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-50 transition-colors group"
                    >
                      <Settings className="w-5 h-5 text-gray-600 group-hover:text-indigo-600" />
                      <span className="font-medium">Panel Admin</span>
                    </a>
                    <a
                      href="/admin/orders"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-50 transition-colors group"
                    >
                      <Package className="w-5 h-5 text-gray-600 group-hover:text-indigo-600" />
                      <span className="font-medium">Mis Órdenes</span>
                    </a>
                    <hr className="my-2" />
                    <a
                      href="/login"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 transition-colors group"
                    >
                      <LogOut className="w-5 h-5 text-gray-600 group-hover:text-red-600" />
                      <span className="font-medium group-hover:text-red-600">Cerrar Sesión</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t animate-slide-down">
          <div className="container py-4 space-y-2">
            {/* Search Bar Mobile */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar productos..."
                className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <a href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-50 transition-colors">
              <Home className="w-5 h-5 text-gray-600" />
              <span className="font-medium">Inicio</span>
            </a>

            <div className="space-y-1">
              <p className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Categorías
              </p>
              {categories.length > 0 ? (
                categories.map((cat) => (
                  <a
                    key={cat.slug}
                    href={`/?cat=${cat.slug}`}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center">
                      <span className="text-sm font-bold text-indigo-600">
                        {cat.name.charAt(0)}
                      </span>
                    </div>
                    <span className="font-medium">{cat.name}</span>
                  </a>
                ))
              ) : (
                <p className="px-4 py-3 text-sm text-gray-500">
                  No hay categorías
                </p>
              )}
            </div>

            <hr className="my-4" />

            <a href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-50 transition-colors">
              <Settings className="w-5 h-5 text-gray-600" />
              <span className="font-medium">Panel Admin</span>
            </a>

            <a href="/admin/orders" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-50 transition-colors">
              <Package className="w-5 h-5 text-gray-600" />
              <span className="font-medium">Órdenes</span>
            </a>

            <a href="/login" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 transition-colors">
              <LogOut className="w-5 h-5 text-gray-600" />
              <span className="font-medium">Cerrar Sesión</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
